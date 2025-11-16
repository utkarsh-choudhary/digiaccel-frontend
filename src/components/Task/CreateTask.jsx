import React, { useEffect } from 'react';
import { useState } from 'react';
import { X, Clock, Calendar } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { createTask, updateTask } from '../../api/Task';

export default function CreateTask({ isOpen, onClose, onTaskCreated, taskToEdit }) {
  const [taskTitle, setTaskTitle] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [date, setDate] = useState('');
  const [description, setDescription] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({
    taskTitle: false,
    date: false,
    startTime: false,
    endTime: false
  });

  const isEditMode = !!taskToEdit;

  // Helper function to convert ISO dateTime to date and time strings
  const parseDateTime = (dateTimeString) => {
    if (!dateTimeString) return { date: '', time: '' };
    
    try {
      const dateObj = new Date(dateTimeString);
      const year = dateObj.getFullYear();
      const month = String(dateObj.getMonth() + 1).padStart(2, '0');
      const day = String(dateObj.getDate()).padStart(2, '0');
      const hours = String(dateObj.getHours()).padStart(2, '0');
      const minutes = String(dateObj.getMinutes()).padStart(2, '0');
      
      return {
        date: `${year}-${month}-${day}`,
        time: `${hours}:${minutes}`
      };
    } catch (error) {
      console.error('Error parsing date/time:', error);
      return { date: '', time: '' };
    }
  };

  // Populate form when editing
  useEffect(() => {
    if (isOpen && taskToEdit) {
      setTaskTitle(taskToEdit.title || '');
      setDescription(taskToEdit.description || '');
      
      if (taskToEdit.dateTime) {
        const { date: parsedDate, time: parsedTime } = parseDateTime(taskToEdit.dateTime);
        setDate(parsedDate);
        setStartTime(parsedTime);
      }
      // Reset errors when editing
      setErrors({ taskTitle: false, date: false, startTime: false });
    } else if (isOpen && !taskToEdit) {
      // Reset form for new task
      setTaskTitle('');
      setStartTime('');
      setEndTime('');
      setDate('');
      setDescription('');
      // Reset errors
      setErrors({ taskTitle: false, date: false, startTime: false });
    }
  }, [isOpen, taskToEdit]);

  // Helper function to convert date and time to ISO dateTime string
  const convertToDateTime = (dateStr, timeStr) => {
    if (!dateStr || !timeStr) return null;
    
    try {
      // For HTML5 date input (YYYY-MM-DD format)
      // Combine date and time: "2024-12-25" + "10:00" = "2024-12-25T10:00:00"
      const dateTimeString = `${dateStr}T${timeStr}:00`;
      const dateObj = new Date(dateTimeString);
      
      // Check if date is valid
      if (isNaN(dateObj.getTime())) {
        return null;
      }
      
      return dateObj.toISOString();
    } catch (error) {
      console.error('Error converting date/time:', error);
      return null;
    }
  };

  const handleSubmitTask = async () => {
    // Validation
    const newErrors = {
      taskTitle: !taskTitle.trim(),
      date: !date.trim(),
      startTime: !startTime.trim(),
      endTime: !endTime.trim()
    };

    setErrors(newErrors);

    if (newErrors.taskTitle || newErrors.date || newErrors.startTime || newErrors.endTime) {
      return;
    }

    setIsLoading(true);

    try {
      // Convert date and startTime to ISO dateTime string
      const dateTime = convertToDateTime(date, startTime);
      
      if (!dateTime) {
        toast.error('Invalid date or time format. Please ensure both date and start time are provided.');
        setIsLoading(false);
        return;
      }

      const payload = {
        title: taskTitle.trim(),
        description: description.trim() || '',
        dateTime: dateTime,
      };

      let response;
      if (isEditMode) {
        // Update existing task
        response = await updateTask(taskToEdit.id, payload);
      } else {
        // Create new task
        response = await createTask(payload);
      }

      // Check if response is an axios error object
      if (response instanceof Error || response?.response) {
        // Error response from axios
        const errorMessage = response?.response?.data?.message || response?.message || `Failed to ${isEditMode ? 'update' : 'create'} task`;
        toast.error(errorMessage);
      } else if (response?.success === false) {
        // Error response from backend
        toast.error(response.message || `Failed to ${isEditMode ? 'update' : 'create'} task`);
      } else if (response?.success === true) {
        // Success response
        toast.success(response.message || `Task ${isEditMode ? 'updated' : 'created'} successfully`);
        
        // Reset form
        setTaskTitle('');
        setStartTime('');
        setEndTime('');
        setDate('');
        setDescription('');
        // Reset errors
        setErrors({ taskTitle: false, date: false, startTime: false, endTime: false });
        
        // Call onTaskCreated callback to refresh tasks list in parent component
        if (onTaskCreated) {
          onTaskCreated();
        }
        
        // Close modal after short delay to show success message
        setTimeout(() => {
          onClose();
        }, 1000);
      } else {
        toast.error('An unexpected error occurred');
      }
    } catch (error) {
      console.error(`${isEditMode ? 'Update' : 'Create'} task error:`, error);
      toast.error(`An error occurred while ${isEditMode ? 'updating' : 'creating'} the task. Please try again.`);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex justify-center bg-black/25"
      onClick={onClose}
    >
      {/* Modal Container */}
      <div 
        className="w-full max-w-[425px] bg-white shadow-lg animate-slide-up flex flex-col absolute bottom-0 sm:bottom-auto sm:top-[259px] h-[585px] max-h-[585px] sm:h-[585px] md:h-[585px]"
        style={{ width: '425px', maxWidth: '100%', height: '585px' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Scrollable Content Area */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8 min-h-0">
          {/* Header */}
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-xl font-bold ">{isEditMode ? 'Edit Task' : 'Add New Task'}</h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600"
              aria-label="Close modal"
            >
              <X size={24} />
            </button>
          </div>

          {/* Task Title */}
          <div className="mb-6">
            <label className="mb-2 block text-sm text-gray-500">
              Task title <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={taskTitle}
              onChange={(e) => {
                setTaskTitle(e.target.value)
                if (errors.taskTitle) {
                  setErrors({ ...errors, taskTitle: false })
                }
              }}
              placeholder="Write a Task Title"
              className={`w-full border px-4 py-3 placeholder-gray-400 focus:outline-none ${
                errors.taskTitle 
                  ? 'border-red-500 focus:border-red-500' 
                  : 'border-gray-300 focus:border-indigo-500'
              }`}
              required
            />
            {errors.taskTitle && (
              <p className="mt-1 text-sm text-red-500">Task title is required</p>
            )}
          </div>

          {/* Set Time */}
          <div className="mb-6">
            <label className="mb-3 block text-sm text-gray-500">
              Set Time <span className="text-red-500">*</span>
            </label>
            <div className="flex gap-4">
              {/* Start Time */}
              <div className="w-[140px]">
                <div className={`flex items-center gap-2 border px-4 py-3 ${
                  errors.startTime 
                    ? 'border-red-500' 
                    : 'border-gray-300'
                }`}>
                  <Clock size={20} className="text-gray-600" />
                  <input
                    type="time"
                    value={startTime}
                    onChange={(e) => {
                      setStartTime(e.target.value)
                      if (errors.startTime) {
                        setErrors({ ...errors, startTime: false })
                      }
                    }}
                    placeholder="Start"
                    className="flex-1 placeholder-gray-600 focus:outline-none"
                    required
                  />
                </div>
                {errors.startTime && (
                  <p className="mt-1 text-sm text-red-500">Start time is required</p>
                )}
              </div>

              {/* End Time */}
              <div className="w-[140px]">
                <div className={`flex items-center gap-2 border px-4 py-3 ${
                  errors.endTime 
                    ? 'border-red-500' 
                    : 'border-gray-300'
                }`}>
                  <Clock size={20} className="text-gray-600" />
                  <input
                    type="time"
                    value={endTime}
                    onChange={(e) => {
                      setEndTime(e.target.value)
                      if (errors.endTime) {
                        setErrors({ ...errors, endTime: false })
                      }
                    }}
                    placeholder="Ends"
                    className="flex-1 placeholder-gray-600 focus:outline-none"
                    required
                  />
                </div>
                {errors.endTime && (
                  <p className="mt-1 text-sm text-red-500">End time is required</p>
                )}
              </div>
            </div>
          </div>

          {/* Set Date */}
          <div className="mb-6">
            <label className="mb-2 block text-sm text-gray-500">
              Set Date <span className="text-red-500">*</span>
            </label>
            <div className={`flex items-center gap-2 border px-4 py-3 ${
              errors.date 
                ? 'border-red-500' 
                : 'border-gray-300'
            }`}>
              <input
                type="date"
                value={date}
                onChange={(e) => {
                  setDate(e.target.value)
                  if (errors.date) {
                    setErrors({ ...errors, date: false })
                  }
                }}
                className="flex-1 placeholder-gray-600 focus:outline-none"
                
              />
              {/* <Calendar size={20} className="text-gray-400" /> */}
            </div>
            {errors.date && (
              <p className="mt-1 text-sm text-red-500">Date is required</p>
            )}
          </div>

          {/* Description */}
          <div className="mb-6">
            <label className="mb-2 block text-sm text-gray-500">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Add Description"
              className="w-full border border-gray-300 px-4 py-3 placeholder-gray-400 focus:border-indigo-500 focus:outline-none"
              rows={2}
            />
          </div>
        </div>

        {/* Fixed Button at Bottom */}
        <div className="p-4 sm:p-6 md:p-8 pt-0 shrink-0">
          <button
            onClick={handleSubmitTask}
            disabled={isLoading}
            className="w-full bg-[#4566EC] py-3 font-semibold text-white hover:bg-[#3a56d4] disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {isLoading ? (isEditMode ? 'Updating...' : 'Creating...') : (isEditMode ? 'Update task' : 'Create task')}
          </button>
        </div>
      </div>
    </div>
  );
}
