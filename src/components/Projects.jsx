import React from 'react'
import { projectsData } from '../assets/assets'

function Projects() {
  return (
     <div className='flex flex-col justify-center items-center container mx-auto p-14 md:px-20 lg:px-32 w-full overflow-hidden' id='Project'>
      <h1 className=' text-2xl sm:text-4xl font-bold mb-2'>Projects <span className='underline underline-offset-4 decoration-1 font-light'>Projects</span></h1>
      <p className='text-gray-500 max-w-80 text-center mb-8 '>Crafting Spaces, Building Legacies—Explore Our Portfolio</p>

      {/* Project Cards */}
      <div className='grid sm:grid-cols-2 lg:grid-cols-3 gap-10'>
        {projectsData.map((project, index) => (
          <div key={index} className='w-full'>
            {/* Image */}
            <img
              src={project.image}
              alt={project.title}
              className='w-full h-80 object-cover rounded-md'
            />

            {/* Info Box */}
            <div className='bg-white -mt-8 mx-auto relative z-10 shadow-lg w-3/4 p-4 text-left rounded'>
              <h2 className='text-lg font-bold text-gray-800 mb-1'>
                {project.title}
              </h2>
              <p className='text-gray-600 text-sm'>
                {project.price} <span className='mx-1 text-gray-400'>|</span>{' '}
                {project.location}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Projects
