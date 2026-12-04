import React from 'react'
import { assets } from '../assets/assets'
import Title from './Title'
import { motion } from 'motion/react'

const Testimonial = () => {

    const testimonials = [
        {
            name: "Kasun Perera",
            location: "Colombo, Sri Lanka",
            image: assets.testimonial_image_1,
            testimonial: "I've rented cars from various providers, and the experience with Car Rental Sri Lanka was exceptional."
        },
        {
            name: "Nimali Fernando",
            location: "Kandy, Sri Lanka",
            image: assets.testimonial_image_2,
            testimonial: "Car Rental made our hill-country trip effortless. The car was clean, well-maintained, and pickup was smooth!"
        },
        {
            name: "Dinesh Jayawardena",
            location: "Galle, Sri Lanka",
            image: assets.testimonial_image_1,
            testimonial: "Highly recommend Car Rental! Great vehicle selection across Sri Lanka with clear LKR pricing and friendly support."
        }
    ];

    return (
        <div className="py-28 px-6 md:px-16 lg:px-24 xl:px-44">

            <Title title="What our customers say" subTitle="Discover why drivers across Sri Lanka choose Car Rental for reliable luxury and everyday vehicles." />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-18">
                {testimonials.map((testimonial, index) => (
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: index * 0.2, ease: 'easeOut' }}
                        viewport={{ once: true, amount: 0.3 }}

                        key={index} className="bg-white p-6 rounded-xl shadow-lg hover:-translate-y-1 transition-all duration-500">

                        <div className="flex items-center gap-3">
                            <img className="w-12 h-12 rounded-full" src={testimonial.image} alt={testimonial.name} />
                            <div>
                                <p className="text-xl">{testimonial.name}</p>
                                <p className="text-gray-500">{testimonial.location}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-1 mt-4">
                            {Array(5).fill(0).map((_, index) => (
                                <img key={index} src={assets.star_icon} alt="star-icon" />
                            ))}
                        </div>
                        <p className="text-gray-500 max-w-90 mt-4 font-light">"{testimonial.testimonial}"</p>
                    </motion.div>
                ))}
            </div>
        </div>
    )
}

export default Testimonial