import React, { useState, useEffect, useRef } from 'react'
import { Trash2, SquarePen, Search, SquareCheckIcon, SquareXIcon, PlusIcon, ArrowLeft  } from 'lucide-react'
import { toast } from 'react-hot-toast'
import CreateTask from '../Task/CreateTask'
import { getAllTasks, getTasksByWeeks, searchTasks, deleteTask, updateTaskStatus } from '../../api/Task'

function HomePage() {
    const [tasks, setTasks] = useState([])
    const [isCreateTaskOpen, setIsCreateTaskOpen] = useState(false)
    const [taskToEdit, setTaskToEdit] = useState(null)
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)
    const [taskToDelete, setTaskToDelete] = useState(null)
    const [isDeleting, setIsDeleting] = useState(false)
    const [isLoading, setIsLoading] = useState(true)
    const [searchQuery, setSearchQuery] = useState('')
    const [isSearching, setIsSearching] = useState(false)
    const [isSearchFocused, setIsSearchFocused] = useState(false)
    const searchInputRef = useRef(null)
    const searchTimeoutRef = useRef(null)
    const [weeklyStats, setWeeklyStats] = useState({
        completedTasks: 0,
        pendingTasks: 0,
        progressPercentage: 0
    })
    const [selectedDate, setSelectedDate] = useState(new Date())

    // Get multiple weeks of dates (3 weeks = 21 days)
    const getCurrentWeekDates = () => {
        const today = new Date()
        const currentDay = today.getDay() // 0 = Sunday, 1 = Monday, etc.
        const startOfWeek = new Date(today)
        startOfWeek.setDate(today.getDate() - currentDay) // Go to Sunday of current week
        
        const weekDates = []
        const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
        const numberOfWeeks = 3 // Show 3 weeks (21 days)
        const totalDays = numberOfWeeks * 7
        
        for (let i = 0; i < totalDays; i++) {
            const date = new Date(startOfWeek)
            date.setDate(startOfWeek.getDate() + i)
            const dateString = date.toDateString()
            weekDates.push({
                dayName: dayNames[i % 7],
                date: date.getDate(),
                fullDate: new Date(date),
                isToday: dateString === today.toDateString(),
                isSelected: dateString === selectedDate.toDateString()
            })
        }
        
        return weekDates
    }

    // Filter tasks by selected date
    const getFilteredTasks = () => {
        if (searchQuery.trim()) {
            return tasks // Don't filter if searching
        }
        
        const selectedDateStr = selectedDate.toDateString()
        return tasks.filter(task => {
            if (!task.dateTime) return false
            const taskDate = new Date(task.dateTime)
            return taskDate.toDateString() === selectedDateStr
        })
    }

    // Format date for display
    const formatSelectedDate = () => {
        const today = new Date()
        const selectedDateStr = selectedDate.toDateString()
        const todayStr = today.toDateString()
        
        if (selectedDateStr === todayStr) {
            return 'Tasks Today'
        }
        
        const options = { month: 'long', day: 'numeric' }
        return `Tasks on ${selectedDate.toLocaleDateString('en-US', options)}`
    }

    // Fetch tasks from API
    const fetchTasks = async () => {
        setIsLoading(true)
        try {
            const response = await getAllTasks()
            
            // Check if response is an axios error object
            if (response instanceof Error || response?.response) {
                // Error response from axios
                const errorMessage = response?.response?.data?.message || response?.message || 'Failed to fetch tasks'
                toast.error(errorMessage)
                setTasks([])
            } else if (response?.success === false) {
                // Error response from backend
                toast.error(response.message || 'Failed to fetch tasks')
                setTasks([])
            } else if (response?.success === true) {
                // Success response - map backend tasks to component format
                const mappedTasks = response.data.map(task => ({
                    id: task._id,
                    title: task.title,
                    completed: task.status === 'Completed',
                    description: task.description,
                    dateTime: task.dateTime,
                    priority: task.priority,
                }))
                setTasks(mappedTasks)
            } else {
                setTasks([])
            }
        } catch (error) {
            console.error('Fetch tasks error:', error)
            toast.error('An error occurred while fetching tasks. Please try again.')
            setTasks([])
        } finally {
            setIsLoading(false)
        }
    }

    // Fetch tasks on component mount
    useEffect(() => {
        fetchTasks()
    }, [])

    // Fetch weekly stats from API
    const fetchWeeklyStats = async () => {
        try {
            const response = await getTasksByWeeks()
            
            // Check if response is an axios error object
            if (response instanceof Error || response?.response) {
                // Error response from axios - use default values
                setWeeklyStats({
                    completedTasks: 0,
                    pendingTasks: 0,
                    progressPercentage: 0
                })
            } else if (response?.success === false) {
                // Error response from backend - use default values
                setWeeklyStats({
                    completedTasks: 0,
                    pendingTasks: 0,
                    progressPercentage: 0
                })
            } else if (response?.success === true && response.data) {
                // Find current week
                const now = new Date()
                const currentWeek = response.data.find(week => {
                    const weekStart = new Date(week.weekStart)
                    const weekEnd = new Date(week.weekEnd)
                    return now >= weekStart && now <= weekEnd
                })

                if (currentWeek) {
                    const completed = currentWeek.completedTasksCount || 0
                    const pending = currentWeek.openTasksCount || 0
                    const total = completed + pending
                    const progress = total > 0 ? Math.round((completed / total) * 100) : 0

                    setWeeklyStats({
                        completedTasks: completed,
                        pendingTasks: pending,
                        progressPercentage: progress
                    })
                } else {
                    // If no current week found, sum all weeks or use default
                    const totalCompleted = response.data.reduce((sum, week) => sum + (week.completedTasksCount || 0), 0)
                    const totalPending = response.data.reduce((sum, week) => sum + (week.openTasksCount || 0), 0)
                    const total = totalCompleted + totalPending
                    const progress = total > 0 ? Math.round((totalCompleted / total) * 100) : 0

                    setWeeklyStats({
                        completedTasks: totalCompleted,
                        pendingTasks: totalPending,
                        progressPercentage: progress
                    })
                }
            }
        } catch (error) {
            console.error('Fetch weekly stats error:', error)
            // Use default values on error
            setWeeklyStats({
                completedTasks: 0,
                pendingTasks: 0,
                progressPercentage: 0
            })
        }
    }

    // Search tasks function
    const handleSearch = async (query) => {
        if (!query || query.trim() === '') {
            // If search is empty, fetch all tasks
            fetchTasks()
            setIsSearching(false)
            return
        }

        setIsSearching(true)
        setIsLoading(true)
        
        try {
            const response = await searchTasks(query.trim())
            
            // Check if response is an axios error object
            if (response instanceof Error || response?.response) {
                // Error response from axios
                const errorMessage = response?.response?.data?.message || response?.message || 'Search failed'
                toast.error(errorMessage)
                setTasks([])
            } else if (response?.success === false) {
                // Error response from backend
                toast.error(response.message || 'Search failed')
                setTasks([])
            } else if (response?.success === true) {
                // Success response - map backend tasks to component format
                const mappedTasks = response.data.map(task => ({
                    id: task._id,
                    title: task.title,
                    completed: task.status === 'Completed',
                    description: task.description,
                    dateTime: task.dateTime,
                    priority: task.priority,
                }))
                setTasks(mappedTasks)
            } else {
                setTasks([])
            }
        } catch (error) {
            console.error('Search tasks error:', error)
            toast.error('An error occurred while searching tasks. Please try again.')
            setTasks([])
        } finally {
            setIsLoading(false)
            setIsSearching(false)
        }
    }

    // Handle search input focus
    const handleSearchFocus = () => {
        setIsSearchFocused(true)
    }

    // Handle search input blur
    const handleSearchBlur = () => {
        // Don't blur immediately - let user click back button first
        // Only blur if search query is empty
        if (!searchQuery.trim()) {
            setIsSearchFocused(false)
        }
    }

    // Handle back button click
    const handleBackClick = () => {
        setSearchQuery('')
        setIsSearchFocused(false)
        setIsSearching(false)
        fetchTasks() // Fetch all tasks again
        if (searchInputRef.current) {
            searchInputRef.current.blur()
        }
    }

    // Handle search input change with debouncing
    const handleSearchChange = (e) => {
        const query = e.target.value
        setSearchQuery(query)

        // Clear previous timeout
        if (searchTimeoutRef.current) {
            clearTimeout(searchTimeoutRef.current)
        }

        // Set new timeout for debouncing (500ms delay)
        searchTimeoutRef.current = setTimeout(() => {
            handleSearch(query)
        }, 500)
    }

    // Cleanup timeout on unmount
    useEffect(() => {
        return () => {
            if (searchTimeoutRef.current) {
                clearTimeout(searchTimeoutRef.current)
            }
        }
    }, [])

    // Handle edit button click
    const handleEditTask = (task) => {
        setTaskToEdit(task)
        setIsCreateTaskOpen(true)
    }

    // Handle delete button click - open confirmation modal
    const handleDeleteTask = (task) => {
        setTaskToDelete(task)
        setIsDeleteModalOpen(true)
    }

    // Confirm and perform deletion
    const confirmDeleteTask = async () => {
        if (!taskToDelete) return

        setIsDeleting(true)

        try {
            const response = await deleteTask(taskToDelete.id)

            // Check if response is an axios error object
            if (response instanceof Error || response?.response) {
                // Error response from axios
                const errorMessage = response?.response?.data?.message || response?.message || 'Failed to delete task'
                toast.error(errorMessage)
            } else if (response?.success === false) {
                // Error response from backend
                toast.error(response.message || 'Failed to delete task')
            } else if (response?.success === true) {
                // Success response
                toast.success(response.message || 'Task deleted successfully')
                
                // Close modal
                setIsDeleteModalOpen(false)
                setTaskToDelete(null)
                
                // Refresh tasks list
                if (searchQuery.trim()) {
                    handleSearch(searchQuery)
                } else {
                    fetchTasks()
                }
                fetchWeeklyStats()
            } else {
                toast.error('An unexpected error occurred')
            }
        } catch (error) {
            console.error('Delete task error:', error)
            toast.error('An error occurred while deleting the task. Please try again.')
        } finally {
            setIsDeleting(false)
        }
    }

    // Cancel deletion
    const cancelDeleteTask = () => {
        setIsDeleteModalOpen(false)
        setTaskToDelete(null)
    }

    // Handle modal close
    const handleCloseModal = () => {
        setIsCreateTaskOpen(false)
        setTaskToEdit(null)
    }

    // Handle task creation/update success - refresh tasks and weekly stats
    const handleTaskCreated = () => {
        // If searching, refresh search results, otherwise fetch all tasks
        if (searchQuery.trim()) {
            handleSearch(searchQuery)
        } else {
            fetchTasks()
        }
        fetchWeeklyStats()
        // Reset edit state
        setTaskToEdit(null)
    }

    // Fetch weekly stats on component mount
    useEffect(() => {
        fetchWeeklyStats()
    }, [])
    
      return (
        <div className="w-full flex justify-center bg-gray-50">
          <main className="flex flex-col min-h-screen bg-white max-w-[425px] w-full relative">
            {/* Main Content */}
            <div className="flex-1 w-full mx-auto px-4 sm:px-6 md:px-8 pt-6 pb-24">
            {/* Search Bar with Back Button */}
            <div className="mb-6">
              <div className="flex items-center gap-3">
                {isSearchFocused && (
                  <button
                    onClick={handleBackClick}
                    className="shrink-0 p-1 -ml-1"
                    aria-label="Back"
                  >
                    <ArrowLeft className="w-6 h-6 text-black" strokeWidth={2} />
                  </button>
                )}
                <div className="relative flex-1">
                  <input
                    ref={searchInputRef}
                    type="text"
                    value={searchQuery}
                    onChange={handleSearchChange}
                    onFocus={handleSearchFocus}
                    onBlur={handleSearchBlur}
                    placeholder="Search for a task"
                    className="w-full px-4 py-3 bg-white border border-gray-200 text-gray-700 placeholder-gray-400 focus:outline-none focus:border-indigo-500"
                  />
                  <Search className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                </div>
              </div>
            </div>
    
            {/* Date Picker - Hide when search is focused */}
            {!isSearchFocused && (
            <div className="mb-6 flex gap-2 overflow-x-auto pb-2">
              {getCurrentWeekDates().map((dayData, idx) => {
                const isActive = dayData.isSelected
                return (
                  <div
                    key={idx}
                    onClick={() => setSelectedDate(dayData.fullDate)}
                    className={`flex flex-col items-center justify-center min-w-[50px] cursor-pointer transition-colors ${
                      isActive
                        ? 'bg-[#4566EC] text-white py-2.5 px-3'
                        : 'text-gray-400 hover:text-gray-600'
                    }`}
                  >
                    <div
                      className={`text-xs ${isActive ? 'font-semibold' : 'font-medium'}`}
                    >
                      {dayData.dayName}
                    </div>
                    <div
                      className={`text-base font-bold mt-0.5 ${
                        isActive ? 'text-white' : 'text-gray-300'
                      }`}
                    >
                      {dayData.date}
                    </div>
                    {isActive && (
                      <div className="mt-1.5 w-1.5 h-1.5 bg-white rounded-full" />
                    )}
                  </div>
                )
              })}
            </div>
            )}
    
            {/* Stats Cards - Hide when search is focused */}
            {!isSearchFocused && (
            <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-6">
              {/* Task Complete Card */}
              <div className="bg-[#EFF2FF] p-4 sm:p-5">
                <div className="flex items-center gap-2.5 mb-3">
                  <div className="bg-[#4566EC] p-2">
                  <SquareCheckIcon />
                  </div>
                  <h3 className="text-gray-700 font-semibold text-sm">Task Complete</h3>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-bold text-gray-900">{weeklyStats.completedTasks}</span>
                  <span className="text-gray-500 text-sm">This Week</span>
                </div>
              </div>
    
              {/* Task Pending Card */}
              <div className="bg-red-50 p-4 sm:p-5">
                <div className="flex items-center gap-2.5 mb-3">
                  <div className="bg-[#FFE6E7] p-2">
                    <SquareXIcon className="w-5 h-5 " />  
                  </div>
                  <h3 className="text-gray-700 font-semibold text-sm">Task Pending</h3>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-bold text-gray-900">{weeklyStats.pendingTasks}</span>
                  <span className="text-gray-500 text-sm">This Week</span>
                </div>
              </div>
            </div>
            )}
    
            {/* Weekly Progress - Hide when search is focused */}
            {!isSearchFocused && (
            <div className="mb-6">
              <h2 className="text-xl font-bold text-gray-900 mb-3">
                Weekly Progress
              </h2>
              <div className="w-full bg-[#DADAFF] overflow-hidden" style={{ height: '24px' }}>
                <div
                  className="bg-[#253C98] h-full transition-all duration-300"
                  style={{ width: `${weeklyStats.progressPercentage}%` }}
                />
              </div>
            </div>
            )}
    
            {/* Tasks Today / Search Results */}
            <div className="mb-6">
              {!isSearchFocused && (
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-bold text-gray-900">
                    {isSearching || searchQuery.trim() ? 'Search Results' : formatSelectedDate()}
                  </h2>
                  {!searchQuery.trim() && (
                    <a href="#" className="text-[#4566EC] font-semibold hover:text-indigo-600 text-sm">
                      View All
                    </a>
                  )}
                </div>
              )}
    
              <div className={`overflow-hidden ${!isSearchFocused ? 'bg-white rounded-lg' : ''}`}>
                {isLoading ? (
                  <div className="px-4 py-8 text-center text-gray-500">
                    {isSearching ? 'Searching...' : 'Loading tasks...'}
                  </div>
                ) : (() => {
                  const filteredTasks = getFilteredTasks()
                  if (filteredTasks.length === 0) {
                    return (
                      <div className="px-4 py-8 text-center text-gray-500">
                        {searchQuery.trim() 
                          ? `No tasks found matching "${searchQuery}"` 
                          : `No tasks found for ${formatSelectedDate().toLowerCase()}. Create your first task!`}
                      </div>
                    )
                  }
                  return filteredTasks.map((task, index) => (
                    <div
                      key={task.id}
                      className={`flex items-center gap-3 px-4 py-3 ${
                        isSearchFocused ? 'border-b border-gray-100' : ''
                      } ${index !== filteredTasks.length - 1 ? 'border-b border-gray-100' : ''}`}
                    >
                      {/* Checkbox */}
                      <div className="shrink-0">
                        <input
                          type="checkbox"
                          checked={task.completed}
                          onChange={async () => {
                            // Optimistically update UI
                            const newCompleted = !task.completed
                            setTasks(
                              tasks.map((t) =>
                                t.id === task.id ? { ...t, completed: newCompleted } : t
                              )
                            )

                            // Update status via API
                            const newStatus = newCompleted ? 'Completed' : 'Open'
                            try {
                              const response = await updateTaskStatus(task.id, newStatus)

                              // Check if response is an axios error object
                              if (response instanceof Error || response?.response) {
                                // Error response - revert UI change
                                setTasks(
                                  tasks.map((t) =>
                                    t.id === task.id ? { ...t, completed: task.completed } : t
                                  )
                                )
                                const errorMessage = response?.response?.data?.message || response?.message || 'Failed to update task status'
                                toast.error(errorMessage)
                              } else if (response?.success === false) {
                                // Error response from backend - revert UI change
                                setTasks(
                                  tasks.map((t) =>
                                    t.id === task.id ? { ...t, completed: task.completed } : t
                                  )
                                )
                                toast.error(response.message || 'Failed to update task status')
                              } else if (response?.success === true) {
                                // Success response - refresh tasks and stats
                                if (searchQuery.trim()) {
                                  handleSearch(searchQuery)
                                } else {
                                  fetchTasks()
                                }
                                fetchWeeklyStats()
                              }
                            } catch (error) {
                              // Revert UI change on error
                              setTasks(
                                tasks.map((t) =>
                                  t.id === task.id ? { ...t, completed: task.completed } : t
                                )
                              )
                              console.error('Update task status error:', error)
                              toast.error('An error occurred while updating the task status. Please try again.')
                            }
                          }}
                          className="w-5 h-5 text-[#4566EC] border-gray-300 rounded cursor-pointer focus:ring-[#4566EC]"
                        />
                      </div>
        
                      {/* Task Title */}
                      <span
                        className={`flex-1 text-base ${
                          task.completed
                            ? 'line-through text-gray-400'
                            : 'text-gray-900'
                        }`}
                      >
                        {task.title}
                      </span>
        
                      {/* Action Icons - Hide in search focused mode */}
                      {!isSearchFocused && (
                        <div className="flex gap-2">
                          <button 
                            onClick={() => handleDeleteTask(task)}
                            className="text-gray-300 hover:text-gray-400 transition-colors"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                          <button 
                            onClick={() => handleEditTask(task)}
                            className="text-gray-300 hover:text-gray-400 transition-colors"
                          >
                            <SquarePen className="w-5 h-5" />
                          </button>
                        </div>
                      )}
                    </div>
                  ))
                })()}
              </div>
            </div>
          </div>
    
            {/* Floating Action Button */}
            <button 
              onClick={() => {
                setTaskToEdit(null)
                setIsCreateTaskOpen(true)
              }}
              className="fixed bottom-6 left-1/2 transform -translate-x-1/2 w-16 h-16 bg-[#4566EC] text-white rounded-full flex items-center justify-center shadow-lg transition-colors z-10 hover:bg-[#3a56d4]"
            >
                <PlusIcon className="w-7 h-7" />
            </button>

            {/* Create/Edit Task Modal */}
            <CreateTask 
              isOpen={isCreateTaskOpen} 
              onClose={handleCloseModal}
              onTaskCreated={handleTaskCreated}
              taskToEdit={taskToEdit}
            />

            {/* Delete Confirmation Modal */}
            {isDeleteModalOpen && (
              <div 
                className="fixed inset-0 z-50 flex justify-center items-center bg-black/50"
                onClick={cancelDeleteTask}
              >
                <div 
                  className="w-full max-w-[425px] mx-4 bg-white rounded-lg shadow-lg p-6"
                  onClick={(e) => e.stopPropagation()}
                >
                  {/* Modal Header */}
                  <h2 className="text-xl font-bold text-gray-900 mb-4">
                    Delete Task
                  </h2>
                  
                  {/* Modal Content */}
                  <p className="text-gray-600 mb-6">
                    Are you sure you want to delete "{taskToDelete?.title}"? This action cannot be undone.
                  </p>
                  
                  {/* Modal Actions */}
                  <div className="flex gap-3 justify-end">
                    <button
                      onClick={cancelDeleteTask}
                      disabled={isDeleting}
                      className="px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={confirmDeleteTask}
                      disabled={isDeleting}
                      className="px-4 py-2 text-white bg-red-500 hover:bg-red-600 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isDeleting ? 'Deleting...' : 'Delete'}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </main>
        </div>
      )
}

export default HomePage