import React, { useState } from 'react';

import './RegisterPage.css';

import { urlConfig } from '../../config'; //Task 1: Import urlConfig from `giftlink-frontend/src/config.js`
import { useAppContext } from '../../context/AuthContext'; //Task 2: Import useAppContext `giftlink-frontend/context/AuthContext.js`
import { useNavigate } from 'react-router-dom'; //Task 3: Import useNavigate from `react-router-dom` to handle navigation after successful registration.




function RegisterPage() {



    //insert code here to create useState hook variables for firstName, lastName, email, password
   const [firstName, setFirstName] = useState('');
   const [lastName, setLastName] = useState('');
   const [email, setEmail] = useState('');
   const [password, setPassword] = useState('');
   //includes a state for error message
   const [showerr, setShowerr] = useState('');
   // create a local variable for naviage and setIsLoggedIn
   const navigate = useNavigate();
   const { setIsLoggedIn } = useAppContext();

    // insert code here to create handleRegister function and include console.log
    const handleRegister = async () => {
        try{
            const response = await fetch(`${urlConfig.backendUrl}/api/auth/register`,{
                method: 'POST',
                headers:{
                    'Content-Type':'application/json',
                },
                body: JSON.stringify({
                    firstName: firstName,
                    lastName: lastName,
                    email: email,
                    password: password
                })
            });
            console.log('response portion passed');

            const json = await response.json();
            console.log('json data', json);
            console.log('er', json.error);

            // Task 1: Access data coming from fetch API
            const data = await response.json();
            // Task 2: Set user details
            if (json.authtoken) {
                sessionStorage.setItem('auth-token', json.authtoken);
                sessionStorage.setItem('name', firstName);
                sessionStorage.setItem('email', json.email);
                //insert code for setting logged in state
                 setIsLoggedIn(true);  
                //insert code for navigating to MainPAge
                navigate(`/app`);

            }
            
            if (josn.error){
                // Setting error message if registraation fails 
                setShowerr(json.error);
            }
            // Task 5: Set an error message if the registration fails.
            // Task 6: Display error message to enduser.


            console.log('Register button is clicked');
        } catch(e){
            console.log("Error fetching detalis: " + e.message);
        }
    }
         return (
            <div className="container mt-5">
                <div className="row justify-content-center">
                    <div className="col-md-6 col-lg-4">
                        <div className="register-card p-4 border rounded">
                            <h2 className="text-center mb-4 font-weight-bold">Register</h2>

                    {/* insert code here to create input elements for all the variables - firstName, lastName, email, password */}
                        <div className="form-group">
                            <label htmlFor='firstName'className='form-label'> First Name</label>
                            <input 
                                id='firstName'
                                type="text" 
                                className='form-control' 
                                value={firstName} 
                                onChange = {(e) => setFirstName(e.target.value)} 
                                placeholder='Enter First Name'
                            />
                        </div>
                        <div className='form-group'>
                            <label htmlFor='lastName'className='form-label'> Last Name</label>
                            <input 
                                id='lastName'
                                type="text" 
                                className='form-control' 
                                value={lastName} 
                                onChange = {(e) => setLastName(e.target.value)} 
                                placeholder='Enter Last Name'
                            />
                        </div>
                        <div className='form-group'>
                            <label htmlFor='email'className='form-label'> Email</label>
                            <input 
                                id='email'
                                type="email" 
                                className='form-control' 
                                value={email} 
                                onChange = {(e) => setEmail(e.target.value)} 
                                placeholder='email@mail.com'
                            />
                        </div>
                        <div className="text-danger">{showerr}</div>
                        <div className='form-group'> 
                            <label htmlFor='password' className='form-label'> Password</label>
                            <input
                                id='password'
                                type='password'
                                className='form-control'
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>


                    {/* insert code here to create a button that performs the `handleRegister` function on click */}
                        <p className="mt-4 text-center">
                            Already a member? <a href="/app/login" className="text-primary">Login</a>
                        </p>
                        <button className='btn btn-primary w-100 mb-3' onClick={handleRegister} >
                            Register
                        </button>

                         </div>
                    </div>
                </div>
            </div>

         )//end of return
}

export default RegisterPage;
