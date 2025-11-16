import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

function LandingPage() {
    const navigate = useNavigate()

    // Redirect to home if user is already authenticated
    useEffect(() => {
        const token = localStorage.getItem('token')
        if (token) {
            navigate('/home', { replace: true })
        }
    }, [navigate])
    return (
        <div className="w-full flex justify-center">
          <main className="flex flex-col h-screen overflow-hidden max-w-[425px] w-full">
            {/* Hero Section */}
            <section className="relative w-full bg-[#4566EC] shrink-0 overflow-hidden h-[60vh]">
            {/* Decorative chevron pattern - top left (pointing right) */}
            <div className="absolute top-14 left-0">
            <svg width="125" height="84" viewBox="0 0 125 84" fill="none" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M118.536 25.6157L139.548 5.62849L135.413 1.28115L116.574 19.2007L100.378 2.17365L98.3101 -1.84476e-05L96.1365 2.06763L76.5734 20.6764L62.4445 5.82302L60.3769 3.64935L58.2032 5.71699L38.6402 24.3258L24.1666 9.1101L22.099 6.93643L19.9253 9.00408L1.40965e-05 27.9575L4.1353 32.3048L21.8869 15.4191L36.3605 30.6348L38.4281 32.8084L40.6018 30.7408L60.1648 12.132L74.2937 26.9854L76.3614 29.1591L78.535 27.0914L98.0981 8.48261L114.295 25.5097L116.362 27.6834L118.536 25.6157ZM116.645 44.6663L118.819 42.5987L139.831 22.6114L135.696 18.2641L116.857 36.1837L100.661 19.1566L98.5929 16.9829L96.4192 19.0506L76.8562 37.6594L62.7273 22.8059L60.6596 20.6323L58.486 22.6999L38.9229 41.3087L24.4494 26.093L22.3818 23.9194L20.2081 25.987L0.282798 44.9404L4.41809 49.2878L22.1697 32.402L36.6432 47.6177L38.7109 49.7914L40.8846 47.7237L60.4476 29.1149L74.5765 43.9683L76.6441 46.142L78.8178 44.0744L98.3809 25.4655L114.577 42.4926L116.645 44.6663ZM119.102 59.5816L116.928 61.6492L114.86 59.4756L98.6636 42.4485L79.1006 61.0573L76.9269 63.1249L74.8593 60.9513L60.7304 46.0978L41.1673 64.7066L38.9937 66.7743L36.926 64.6006L22.4525 49.3849L4.70087 66.2707L0.565581 61.9234L20.4909 42.9699L22.6646 40.9023L24.7322 43.076L39.2057 58.2917L58.7688 39.6829L60.9424 37.6152L63.0101 39.7889L77.139 54.6423L96.702 36.0335L98.8757 33.9658L100.943 36.1395L117.14 53.1666L135.978 35.247L140.114 39.5944L119.102 59.5816ZM117.211 78.6322L119.384 76.5645L140.396 56.5773L136.261 52.2299L117.423 70.1495L101.226 53.1225L99.1585 50.9488L96.9848 53.0164L77.4218 71.6252L63.2929 56.7718L61.2252 54.5981L59.0515 56.6658L39.4885 75.2746L25.015 60.0589L22.9473 57.8852L20.7737 59.9529L0.848365 78.9063L4.98366 83.2536L22.7353 66.3679L37.2088 81.5836L39.2765 83.7572L41.4501 81.6896L61.0132 63.0808L75.1421 77.9342L77.2097 80.1079L79.3834 78.0402L98.9464 59.4314L115.143 76.4585L117.211 78.6322Z" fill="#5677FF"/>
</svg>
            </div>
    
            {/* Decorative partial circle - top right (bottom-left quadrant) */}
            <div className="absolute top-0 right-0">
            <svg width="70" height="42" viewBox="0 0 70 42" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M88 -2C88 22.3005 68.3005 42 44 42C19.6995 42 0 22.3005 0 -2C0 -26.3005 19.6995 -46 44 -46C68.3005 -46 88 -26.3005 88 -2ZM18.8175 -2C18.8175 11.9079 30.0921 23.1825 44 23.1825C57.9079 23.1825 69.1825 11.9079 69.1825 -2C69.1825 -15.9079 57.9079 -27.1825 44 -27.1825C30.0921 -27.1825 18.8175 -15.9079 18.8175 -2Z" fill="#5677FF"/>
</svg>
            </div>
    
            {/* Decorative chevron pattern - bottom right (pointing left) */}
            <div className="absolute bottom-8 right-0">
            <svg width="125" height="84" viewBox="0 0 125 84" fill="none" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M118.536 25.6157L139.548 5.62849L135.413 1.28115L116.574 19.2007L100.378 2.17365L98.3101 -1.84476e-05L96.1365 2.06763L76.5734 20.6764L62.4445 5.82302L60.3769 3.64935L58.2032 5.71699L38.6402 24.3258L24.1666 9.1101L22.099 6.93643L19.9253 9.00408L1.40965e-05 27.9575L4.1353 32.3048L21.8869 15.4191L36.3605 30.6348L38.4281 32.8084L40.6018 30.7408L60.1648 12.132L74.2937 26.9854L76.3614 29.1591L78.535 27.0914L98.0981 8.48261L114.295 25.5097L116.362 27.6834L118.536 25.6157ZM116.645 44.6663L118.819 42.5987L139.831 22.6114L135.696 18.2641L116.857 36.1837L100.661 19.1566L98.5929 16.9829L96.4192 19.0506L76.8562 37.6594L62.7273 22.8059L60.6596 20.6323L58.486 22.6999L38.9229 41.3087L24.4494 26.093L22.3818 23.9194L20.2081 25.987L0.282798 44.9404L4.41809 49.2878L22.1697 32.402L36.6432 47.6177L38.7109 49.7914L40.8846 47.7237L60.4476 29.1149L74.5765 43.9683L76.6441 46.142L78.8178 44.0744L98.3809 25.4655L114.577 42.4926L116.645 44.6663ZM119.102 59.5816L116.928 61.6492L114.86 59.4756L98.6636 42.4485L79.1006 61.0573L76.9269 63.1249L74.8593 60.9513L60.7304 46.0978L41.1673 64.7066L38.9937 66.7743L36.926 64.6006L22.4525 49.3849L4.70087 66.2707L0.565581 61.9234L20.4909 42.9699L22.6646 40.9023L24.7322 43.076L39.2057 58.2917L58.7688 39.6829L60.9424 37.6152L63.0101 39.7889L77.139 54.6423L96.702 36.0335L98.8757 33.9658L100.943 36.1395L117.14 53.1666L135.978 35.247L140.114 39.5944L119.102 59.5816ZM117.211 78.6322L119.384 76.5645L140.396 56.5773L136.261 52.2299L117.423 70.1495L101.226 53.1225L99.1585 50.9488L96.9848 53.0164L77.4218 71.6252L63.2929 56.7718L61.2252 54.5981L59.0515 56.6658L39.4885 75.2746L25.015 60.0589L22.9473 57.8852L20.7737 59.9529L0.848365 78.9063L4.98366 83.2536L22.7353 66.3679L37.2088 81.5836L39.2765 83.7572L41.4501 81.6896L61.0132 63.0808L75.1421 77.9342L77.2097 80.1079L79.3834 78.0402L98.9464 59.4314L115.143 76.4585L117.211 78.6322Z" fill="#5677FF"/>
</svg>
            </div>
    
            {/* Content area */}
            <div className="relative z-10 mx-auto px-4 h-full flex items-center justify-center py-8">
              <div className="text-center text-white">
              </div>
            </div>
          </section>
    
          {/* Content Section */}
          <section className="flex-1 bg-white px-4 py-6 flex flex-col overflow-hidden">
            <div className="mx-auto flex-1 flex flex-col w-full">
              <div className="mt-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  Manage What To Do
                </h2>
                <p className="text-sm text-gray-600 mb-6 leading-relaxed">
                  The best way to manage what you have to do, don't forget your plans
                </p>
              </div>
    
              {/* Spacer to push button to bottom */}
              <div className="flex-1"></div>
    
              {/* Get Started Button */}
              <button onClick={() => navigate('/login')} type='button' className="w-full bg-[#4566EC] hover:bg-indigo-600 text-white font-semibold py-2.5 px-5 text-sm transition-colors duration-200 mt-auto">
                Get Started
              </button>
            </div>
          </section>
          </main>
        </div>
      )
}

export default LandingPage