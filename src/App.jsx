import React, { Component } from 'react'
import './App.css';
export default class App extends Component {
  constructor(){
    super();
    this.state = {data: {
      name: "Armaan",
      role: "Student",
      bio: "I am a student learning React",
      status: [{label: "posts", value: 50},
        {label: "followers", value: 10000},
        {label: "following", value: 150}]
    }}
  }
  render() {
    const {data} = this.state;
    const BASEURL = import.meta.env.BASE_URL;
    return (
     <div>
      <div className='app'>
                <div className='profile'>
                    <img src={BASEURL+"my photo 2.jpg"} alt='' />
                    <div className='info'>
                        <legend className='name'>{data.name}</legend>
                        <legend className='role'>{data.role}</legend>
                        <legend className='bio'>{data.bio}</legend>
                        <button className='follow'>Follow</button>
                        <button className='message'>Message</button>
                    </div>
                </div>
                <div className='status'>
                    {data.status.map((d)=>(
                      <div className='info'>
                            <legend className='value'>{d.value}</legend>
                            <legend className='label'>{d.label.toUpperCase()}</legend>
                        </div>
                    ))}
                </div>
            </div>
      </div>
    )
  }
  }