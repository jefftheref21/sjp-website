import { useState } from 'react';
import { Calendar, Users, Heart, Mail, Instagram, Facebook, Twitter, MapPin, Phone } from 'lucide-react';

export default function SJPWebsite() {
  const [currentPage, setCurrentPage] = useState('home');

  const events = [
    {
      id: 1,
      title: 'Weekly General Meeting',
      date: 'January 25, 2026',
      time: '6:00 PM',
      location: 'Stewart Center, Room 302',
      description: 'Join us for our weekly meeting to discuss upcoming initiatives and community building.',
      image: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=800&h=600&fit=crop'
    },
    {
      id: 2,
      title: 'Palestine Awareness Week',
      date: 'February 10-14, 2026',
      time: 'Various Times',
      location: 'Multiple Locations',
      description: 'A week of educational events, speakers, and cultural activities to raise awareness about Palestinian history and culture.',
      image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=600&fit=crop'
    },
    {
      id: 3,
      title: 'Community Fundraiser',
      date: 'March 5, 2026',
      time: '5:00 PM',
      location: 'Purdue Memorial Union',
      description: 'Fundraising event to support humanitarian relief efforts.',
      image: 'https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=800&h=600&fit=crop'
    }
  ];

  const boardMembers = [
    {
      name: 'Sarah Ahmed',
      position: 'President',
      major: 'Political Science',
      year: 'Senior',
      bio: 'Passionate about human rights advocacy and community organizing.'
    },
    {
      name: 'Michael Chen',
      position: 'Vice President',
      major: 'International Studies',
      year: 'Junior',
      bio: 'Dedicated to fostering dialogue and building bridges across communities.'
    },
    {
      name: 'Layla Hassan',
      position: 'Secretary',
      major: 'Communications',
      year: 'Sophomore',
      bio: 'Committed to amplifying Palestinian voices and stories.'
    },
    {
      name: 'David Rodriguez',
      position: 'Treasurer',
      major: 'Business Management',
      year: 'Junior',
      bio: 'Focused on sustainable fundraising and resource management.'
    },
    {
      name: 'Fatima Ali',
      position: 'Events Coordinator',
      major: 'Engineering',
      year: 'Senior',
      bio: 'Creating meaningful events that educate and inspire action.'
    },
    {
      name: 'James Thompson',
      position: 'Social Media Director',
      major: 'Media Studies',
      year: 'Sophomore',
      bio: 'Sharing our message and building our online community.'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Fixed Header */}
      <header className="bg-white shadow-sm fixed top-0 left-0 right-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center">
                <Heart className="text-white" size={24} />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Students for Justice in Palestine</h1>
                <p className="text-xs text-gray-600">Purdue University Chapter</p>
              </div>
            </div>
            <nav className="flex space-x-6">
              <button
                onClick={() => setCurrentPage('home')}
                className={`font-medium px-3 py-2 rounded transition ${currentPage === 'home' ? 'text-green-700 bg-green-50' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'}`}
              >
                Home
              </button>
              <button
                onClick={() => setCurrentPage('events')}
                className={`font-medium px-3 py-2 rounded transition ${currentPage === 'events' ? 'text-green-700 bg-green-50' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'}`}
              >
                Events
              </button>
              <button
                onClick={() => setCurrentPage('board')}
                className={`font-medium px-3 py-2 rounded transition ${currentPage === 'board' ? 'text-green-700 bg-green-50' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'}`}
              >
                Board
              </button>
              <button
                onClick={() => setCurrentPage('contact')}
                className={`font-medium px-3 py-2 rounded transition ${currentPage === 'contact' ? 'text-green-700 bg-green-50' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'}`}
              >
                Contact
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content - with top padding to account for fixed header */}
      <main className="max-w-7xl mx-auto px-4 pt-24 pb-8">
        {currentPage === 'home' && (
          <div>
            {/* Hero Section */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden mb-8">
              <div className="h-64 bg-gradient-to-r from-green-700 to-red-700 flex items-center justify-center">
                <div className="text-center text-white px-4">
                  <h2 className="text-4xl font-bold mb-2">Welcome to SJP Purdue</h2>
                  <p className="text-xl">Building solidarity, advocating for justice</p>
                </div>
              </div>
            </div>

            {/* About Section */}
            <div className="bg-white rounded-lg shadow-md p-8 mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">About Our Chapter</h2>
              <div className="prose max-w-none text-gray-700 space-y-4">
                <p>
                  Students for Justice in Palestine at Purdue University is a student-led organization dedicated to raising awareness about Palestinian rights, culture, and history. We believe in the power of education, advocacy, and community action to create positive change.
                </p>
                <p>
                  Our chapter brings together students from diverse backgrounds who are committed to social justice and human rights. Through educational programming, cultural events, and advocacy initiatives, we work to foster understanding and solidarity within the Purdue community.
                </p>
                <p>
                  We welcome all students who are interested in learning more about Palestine, engaging in meaningful dialogue, and taking action for justice and equality.
                </p>
              </div>
            </div>

            {/* Mission Section */}
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="bg-white rounded-lg shadow-md p-6">
                <Users className="text-green-700 mb-4" size={32} />
                <h3 className="text-xl font-bold text-gray-900 mb-2">Community</h3>
                <p className="text-gray-600">Building a supportive community of students dedicated to justice and human rights.</p>
              </div>
              <div className="bg-white rounded-lg shadow-md p-6">
                <Calendar className="text-green-700 mb-4" size={32} />
                <h3 className="text-xl font-bold text-gray-900 mb-2">Education</h3>
                <p className="text-gray-600">Providing educational resources and events to raise awareness about Palestinian history and culture.</p>
              </div>
              <div className="bg-white rounded-lg shadow-md p-6">
                <Heart className="text-green-700 mb-4" size={32} />
                <h3 className="text-xl font-bold text-gray-900 mb-2">Advocacy</h3>
                <p className="text-gray-600">Advocating for Palestinian rights and promoting dialogue on campus and beyond.</p>
              </div>
            </div>

            {/* Call to Action */}
            <div className="bg-green-700 text-white rounded-lg shadow-md p-8 text-center">
              <h2 className="text-2xl font-bold mb-4">Get Involved</h2>
              <p className="mb-6">Join us at our next meeting or event. All are welcome!</p>
              <button
                onClick={() => setCurrentPage('events')}
                className="bg-white text-green-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
              >
                View Upcoming Events
              </button>
            </div>
          </div>
        )}

        {currentPage === 'events' && (
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Upcoming Events</h2>
            <div className="space-y-6">
              {events.map(event => (
                <div key={event.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                  <div className="md:flex">
                    <div className="md:w-1/3">
                      <img 
                        src={event.image} 
                        alt={event.title}
                        className="w-full h-64 md:h-full object-cover"
                      />
                    </div>
                    <div className="md:w-2/3 p-6">
                      <div className="flex items-start space-x-4">
                        <div className="bg-green-100 rounded-lg p-3">
                          <Calendar className="text-green-700" size={24} />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-xl font-bold text-gray-900 mb-2">{event.title}</h3>
                          <div className="text-gray-600 space-y-1 mb-3">
                            <p><strong>Date:</strong> {event.date}</p>
                            <p><strong>Time:</strong> {event.time}</p>
                            <p><strong>Location:</strong> {event.location}</p>
                          </div>
                          <p className="text-gray-700">{event.description}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-8 bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Stay Updated</h3>
              <p className="text-gray-600 mb-4">Follow us on social media to never miss an event!</p>
              <div className="flex space-x-4">
                <a href="#" className="text-pink-600 hover:text-pink-700 transition">
                  <Instagram size={28} />
                </a>
                <a href="#" className="text-blue-600 hover:text-blue-700 transition">
                  <Facebook size={28} />
                </a>
                <a href="#" className="text-blue-400 hover:text-blue-500 transition">
                  <Twitter size={28} />
                </a>
              </div>
            </div>
          </div>
        )}

        {currentPage === 'board' && (
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Board Members</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {boardMembers.map((member, index) => (
                <div key={index} className="bg-white rounded-lg shadow-md p-6">
                  <div className="w-24 h-24 bg-gradient-to-br from-green-600 to-green-800 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <span className="text-white text-3xl font-bold">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div className="text-center">
                    <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
                    <p className="text-green-700 font-semibold mb-2">{member.position}</p>
                    <p className="text-sm text-gray-600 mb-1">{member.major}</p>
                    <p className="text-sm text-gray-500 mb-3">{member.year}</p>
                    <p className="text-gray-700 text-sm">{member.bio}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 bg-white rounded-lg shadow-md p-6 text-center">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Interested in Joining Our Board?</h3>
              <p className="text-gray-600 mb-4">We're always looking for passionate students to help lead our organization. Reach out to learn about opportunities!</p>
              <button
                onClick={() => setCurrentPage('contact')}
                className="bg-green-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-800 transition"
              >
                Contact Us
              </button>
            </div>
          </div>
        )}

        {currentPage === 'contact' && (
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Contact Us</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg shadow-md p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Get in Touch</h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <Mail className="text-green-700 mt-1" size={24} />
                    <div>
                      <p className="font-semibold text-gray-900">Email</p>
                      <a href="mailto:sjp@purdue.edu" className="text-green-700 hover:underline">sjp@purdue.edu</a>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <MapPin className="text-green-700 mt-1" size={24} />
                    <div>
                      <p className="font-semibold text-gray-900">Location</p>
                      <p className="text-gray-600">Purdue University<br/>West Lafayette, IN 47907</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Users className="text-green-700 mt-1" size={24} />
                    <div>
                      <p className="font-semibold text-gray-900">Follow Us</p>
                      <div className="flex space-x-3 mt-2">
                        <a href="#" className="text-pink-600 hover:text-pink-700 transition">
                          <Instagram size={24} />
                        </a>
                        <a href="#" className="text-blue-600 hover:text-blue-700 transition">
                          <Facebook size={24} />
                        </a>
                        <a href="#" className="text-blue-400 hover:text-blue-500 transition">
                          <Twitter size={24} />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Send Us a Message</h3>
                <form className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Name</label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Email</label>
                    <input 
                      type="email" 
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
                      placeholder="your.email@example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Message</label>
                    <textarea 
                      rows="4"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
                      placeholder="Your message..."
                    ></textarea>
                  </div>
                  <button 
                    type="submit"
                    className="w-full bg-green-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-800 transition"
                  >
                    Send Message
                  </button>
                </form>
              </div>
            </div>

            <div className="mt-8 bg-green-700 text-white rounded-lg shadow-md p-8">
              <h3 className="text-2xl font-bold mb-4">Join Our Mailing List</h3>
              <p className="mb-4">Stay updated on our latest events, initiatives, and news.</p>
              <div className="flex space-x-2">
                <input 
                  type="email" 
                  className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none"
                  placeholder="Enter your email"
                />
                <button className="bg-white text-green-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white mt-12 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-gray-300">© 2026 Students for Justice in Palestine - Purdue Chapter</p>
          <p className="text-gray-400 text-sm mt-2">Committed to justice, education, and solidarity</p>
        </div>
      </footer>
    </div>
  );
}
