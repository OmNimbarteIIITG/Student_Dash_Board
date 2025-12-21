import React from "react";
import { Link } from "react-router-dom";

// images

import logo from "../../assets/images/logo.png";
import Ambulance from "../../assets/images/Ambulance.png";
import bloodbank from "../../assets/images/blood_bank.png";
import { FiMapPin, FiPhoneCall } from "react-icons/fi";
import "./Ambulance.css";
import location from "../../assets/images/location.png";
import call from "../../assets/images/call.svg";

export default function FirstAid() {
  return (
    <div className="page">
      {/* ================= HEADER ================= */}
      <div className="header">
        <div className="lo_name">
          <div className="logo">
            <img src={logo} alt="Emergency" />
          </div>

          <div className="name">
            <div className="n1">
              <h1>Ambulace Service</h1>
            </div>
            <div className="n2">
              Find Nearby Ambulance in real-time
            </div>
          </div>
        </div>
      </div>
        {/* ================= MAIN ================= */}

        <div className="main"> 
            
            <div className="emergency-bar2">
              <div className="eme2 loc">
                <Link to="#">
                    <img src={location} alt="Location" />
                    <span>Use Current Location</span>
                  </Link>
              </div>

              <div className="eme2 call">
                  <Link to="#">
                    <img src={call} alt="Call" />
                    <span>Call Ambulance</span>
                </Link>
              </div>

            </div>

        </div>
            

            
            


    

    </div>
  );}