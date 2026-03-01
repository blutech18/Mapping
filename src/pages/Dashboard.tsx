import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Search, User, Clock, HelpCircle } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { getAllSections, searchCemetery } from '../data/mockData';
import { supabase } from '../lib/supabase';

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const sections = getAllSections();
  const [searchQuery, setSearchQuery] = useState('');
  const [quickSearchResults, setQuickSearchResults] = useState<any[]>([]);
  const [showFeedbackForm, setShowFeedbackForm] = useState(false);
  const [feedback, setFeedback] = useState({ subject: '', message: '' });
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleQuickSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      const results = searchCemetery(searchQuery);
      setQuickSearchResults(results.slice(0, 3)); // Show only top 3 results
    }
  };

  const handleFeedbackSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      const { error: submitError } = await supabase
        .from('feedback')
        .insert([
          {
            user_id: user?.id,
            subject: feedback.subject,
            message: feedback.message
          }
        ]);

      if (submitError) {
        throw submitError;
      }

      setFeedbackSubmitted(true);
      
      // Reset form after 3 seconds
      setTimeout(() => {
        setFeedbackSubmitted(false);
        setShowFeedbackForm(false);
        setFeedback({ subject: '', message: '' });
      }, 3000);
    } catch (err) {
      console.error('Error submitting feedback:', err);
      setError('Failed to submit feedback. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="page-container">
      <div className="mb-8">
        <h1 className="font-heading text-3xl font-semibold mb-2">Welcome, {user?.first_name || 'Visitor'}</h1>
        <p className="text-gray-600">
          Find, navigate, and explore Bolonsori Public Cemetery using our interactive tools.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {/* Quick Search */}
        <div className="card col-span-1 lg:col-span-2">
          <div className="flex items-center mb-4">
            <Search className="h-5 w-5 text-primary mr-2" />
            <h2 className="text-xl font-heading font-semibold">Quick Search</h2>
          </div>
          
          <form onSubmit={handleQuickSearch} className="mb-4">
            <div className="flex">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by name, plot number, or section..."
                className="input-field flex-grow mr-2"
              />
              <button type="submit" className="btn btn-primary">
                Search
              </button>
            </div>
          </form>
          
          {quickSearchResults.length > 0 && (
            <div>
              <div className="border-t border-gray-200 pt-4">
                <h3 className="font-medium mb-2">Results</h3>
                <ul className="space-y-2">
                  {quickSearchResults.map((result) => (
                    <li key={result.id} className="p-3 bg-gray-50 rounded-md hover:bg-gray-100 transition-colors">
                      <div className="flex justify-between">
                        <div>
                          <p className="font-medium">{result.name}</p>
                          <p className="text-sm text-gray-600">{result.description}</p>
                        </div>
                        <Link 
                          to={`/map?id=${result.id}&type=${result.type}`}
                          className="text-primary hover:text-primary-light text-sm self-center"
                        >
                          View on Map →
                        </Link>
                      </div>
                    </li>
                  ))}
                </ul>
                <div className="mt-3 text-right">
                  <Link to="/search" className="text-primary hover:text-primary-light text-sm">
                    See all results →
                  </Link>
                </div>
              </div>
            </div>
          )}
          
          {!quickSearchResults.length && searchQuery && (
            <p className="text-gray-500 italic">No results found. Try a different search term.</p>
          )}
        </div>
        
        {/* Recent Activity */}
        <div className="card">
          <div className="flex items-center mb-4">
            <Clock className="h-5 w-5 text-primary mr-2" />
            <h2 className="text-xl font-heading font-semibold">Recent Activity</h2>
          </div>
          
          <div className="space-y-3">
            <div className="p-3 bg-gray-50 rounded-md">
              <p className="text-sm text-gray-500">Today</p>
              <p>Visited Memorial Garden section</p>
            </div>
            <div className="p-3 bg-gray-50 rounded-md">
              <p className="text-sm text-gray-500">Yesterday</p>
              <p>Searched for "Smith family"</p>
            </div>
            <div className="p-3 bg-gray-50 rounded-md">
              <p className="text-sm text-gray-500">3 days ago</p>
              <p>Updated profile information</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Sections */}
      <div className="mb-8">
        <div className="flex items-center mb-4">
          <MapPin className="h-5 w-5 text-primary mr-2" />
          <h2 className="text-xl font-heading font-semibold">Cemetery Sections</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {sections.map((section) => (
            <div key={section.id} className="card hover:shadow-lg transition-shadow">
              <h3 className="font-heading font-semibold mb-2">{section.name}</h3>
              <p className="text-sm text-gray-600 mb-4 line-clamp-2">{section.description}</p>
              <div className="flex justify-between items-center">
                <span className="text-sm">
                  {section.plots.length} plots
                </span>
                <Link 
                  to={`/map?id=${section.id}&type=section`}
                  className="text-primary hover:text-primary-light text-sm"
                >
                  View on Map →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Help/Feedback section */}
      <div className="card bg-secondary-light bg-opacity-10 border border-secondary-light border-opacity-20">
        <div className="flex items-start">
          <HelpCircle className="h-6 w-6 text-secondary mr-3 mt-1" />
          <div className="flex-grow">
            <h2 className="text-xl font-heading font-semibold mb-2">Need Help?</h2>
            <p className="mb-4">
              If you need assistance or have feedback about the cemetery mapping system, please let us know.
            </p>
            
            {!showFeedbackForm && !feedbackSubmitted && (
              <button 
                onClick={() => setShowFeedbackForm(true)} 
                className="btn btn-secondary"
              >
                Provide Feedback
              </button>
            )}
            
            {showFeedbackForm && !feedbackSubmitted && (
              <form onSubmit={handleFeedbackSubmit} className="mt-4 space-y-4">
                {error && (
                  <div className="bg-red-50 border-l-4 border-red-500 p-4">
                    <p className="text-sm text-red-700">{error}</p>
                  </div>
                )}
                
                <div className="form-group">
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    value={feedback.subject}
                    onChange={(e) => setFeedback({...feedback, subject: e.target.value})}
                    required
                    className="input-field"
                    disabled={isSubmitting}
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    value={feedback.message}
                    onChange={(e) => setFeedback({...feedback, message: e.target.value})}
                    required
                    className="input-field"
                    disabled={isSubmitting}
                  ></textarea>
                </div>
                
                <div className="flex space-x-3">
                  <button 
                    type="submit" 
                    className="btn btn-secondary"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Submitting...' : 'Submit Feedback'}
                  </button>
                  <button 
                    type="button" 
                    onClick={() => setShowFeedbackForm(false)}
                    className="btn btn-outline"
                    disabled={isSubmitting}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
            
            {feedbackSubmitted && (
              <div className="bg-green-50 border border-green-200 rounded-md p-4">
                <p className="text-green-700">Thank you for your feedback! We'll review it shortly.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;