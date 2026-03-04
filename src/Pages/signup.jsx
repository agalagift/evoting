import React from 'react'


const Signup = () => {
  // Simple function to handle form submission
  const handleSubmit = (event) => {
    event.preventDefault();
    
    // Get form values directly from the form
    const form = event.target;
    const matricNumber = form.matricNumber.value;
    const password = form.password.value;
    
    // Check if both fields are filled
    if (matricNumber === '' || password === '') {
      alert('Please fill in both fields');
      return;
    }
    
    // Check password length
    if (password.length < 8) {
      alert('Password must be at least 8 characters long');
      return;
    }
    
    // Show success message
    alert('Signup successful! ');
    
    // Clear form
    form.reset();
     setTimeout(() => {
      window.location.href = '/'; 
    }, 1000);
  };
  

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-white p-8 rounded-lg shadow-md w-96">
        <h2 className="text-2xl font-bold mb-6 text-center text-[#1E3A8A]">
          Student SignUp
        </h2>
        <p className="text-slate-400 text-center text-sm mb-9">Register with your matric number to get started.</p>

        
        <form onSubmit={handleSubmit}>
          {/* Matric Number Input */}
          <div className="mb-4">
            <label 
              htmlFor="matricNumber" 
              className="block text-gray-700 text-sm font-semibold mb-2"
            >
              Matric Number
            </label>
            <input
              type="text"
              id="matricNumber"
              name="matricNumber"
              placeholder="Enter your matric number(eg 2023/CS/001)"
              className="w-full text-xs px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
            />
          </div>

          {/* Password Input */}
          <div className="mb-6">
            <label 
              htmlFor="password" 
              className="block text-gray-700 text-sm font-semibold mb-2"
            >
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="Enter your password"
              className="w-full text-xs px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
            />
            <p className="text-xs text-gray-500 mt-1">
              Password must be at least 8 characters
            </p>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-[#1E3A8A] shadow-2xl text-white py-2 px-4 rounded-md hover:bg-[#0d2669] transition duration-200 font-semibold"
          >
            Sign Up
          </button>
        </form>

        
        
        
      </div>
    </div>
  );
};

export default Signup;
    
