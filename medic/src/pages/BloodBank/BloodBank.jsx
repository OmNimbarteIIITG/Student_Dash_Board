import React from "react";
import { Link } from "react-router-dom";

// images

import logo from "../../assets/images/logo.png";
import "./BloodBank.css";
import location from "../../assets/images/location.png";
import call from "../../assets/images/call.png";
import bus from "../../assets/images/road_acc.png";
import green_valley from "../../assets/images/Green_valley.png";
import city_care from "../../assets/images/city_care.png";
import downtown from "../../assets/images/downtown.png";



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
              <h1>BloodBank Services</h1>
            </div>
            <div className="n2">
              Find Nearby Blood Banks
            </div>
          </div>
        </div>
      </div>
        {/* ================= MAIN ================= */}

        {/* ================= Emergency Bar ================= */}
        <div className="main"> 
            
            <div className="head_emerbar">
                <div className="emergency-bar3">
                    <div className="eme3 loc">
                    <Link to="#" onClick={()=> alert("Choose you location")}>
                        <img src={location} alt="Location" />
                        <span>Use Current Location</span>
                        </Link>
                    </div>

                    <div className="eme3 call loc3">
                        <a href="tel:112">
                        <img src={call} alt="Call" />
                        <span>Emergency Blood Request</span>
                        </a>
                    </div>
                </div>
                <div className="blood_group">
                    <div>
                      <button className="grpbut a">A+</button>
                    </div>

                    <div>
                      <button className="grpbut">A-</button>
                    </div>

                    <div>
                      <button className="grpbut">B+</button>
                    </div>

                    <div>
                      <button className="grpbut">B-</button>
                    </div>

                    <div>
                      <button className="grpbut">AB+</button>
                    </div>

                    <div>
                      <button className="grpbut">AB-</button>
                    </div>

                    <div>
                      <button className="grpbut">O+</button>
                    </div>

                    <div>
                      <button className="grpbut o">O-</button>
                    </div>

                </div>
            </div>
          {/* ================= Emergency Bar Ends ================= */}
          
      {/*  ====================== Content ========================= */}
          <div className="bloodbank-content">
            <div className="bloodbank-cont-head">
              <h2>Nearby Blood Banks</h2>
            </div>

            <div className="List-Map">
                  {/*  ================ BloodBank List ==================== */}
                <div className="bloodbank-list">
                  
                    <BloodBankCard
                      img={green_valley}
                      title="Green Valley Blood Bank"
                      dist="3.5 km"
                      status="available"
                      hospital="Green Valley Hospital"
                    />

                    <BloodBankCard
                      img={city_care}
                      title="City Care Blood Bank"
                      dist="2.8 km"
                      status="low"
                      hospital="Sunrise Health Center"
                    />
                    <BloodBankCard
                      img={downtown}
                      title="24/7 Emergency Blood Bank"
                      dist="4.2 km"
                      status="not"
                      hospital="Downtown Health Center"
                    />

                </div>
                {/*  ================ BloodBank List Ends ==================== */}
                
                {/* ================= Map Section ========================= */}
                <div className="BloodBank-Map"> 

                    <iframe
                      title="BloodBank Map"
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.835434509374!2d144.9537353153166!3d-37.81627974202195!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad642af0f11fd81%3A0xf577d6f5d4e8b4c2!2sFederation%20Square!5e0!3m2!1sen!2sus!4v1614031234567!5m2!1sen!2sus"
                      width="100%"
                      height="400"
                      style={{ border: 0 }}
                      allowFullScreen=""
                      loading="lazy"
                    ></iframe>
                </div>
                {/* ================= Map Section Ends ========================= */}
            </div>
          </div>
        {/*  ====================== Content Ends ========================= */}
      {/* ================= MAIN ENDS ================= */}
    </div>

{/* ====================  Footer  ===================== */}
    <div className="bfoot">
      <div className="bloodfoot">
        ⚠️ For critical cases, contact hospitals immediately
      </div>
    </div>
{/* ====================  Footer Ends ===================== */}

  </div>

  );
}

{/* ================= Blood Bank Card Component ================= */}

function BloodBankCard({ img, title, dist, status, hospital }) {

const stockText = {
    available: "● Available",
    low: "● Low Stock",
    not: "● Not Available",
  };

  return (
    <div className="bloodbank-card-pro">
      {/* Image */}
      <div className="bloodbank-img">
        <img src={img} alt={title} />
      </div>

      {/* Info */}
      <div className="bloodbank-info">
        <div className="bloodbank-header">
          <h3>{title}</h3>
        </div>

        <div className="bloodbank-row">
              <span className="icon location">📍</span>
              <span>{dist} away</span>
        </div>

        <div className="bloodbank-row">
          <span className="icon hospital">🏥</span>
          <span>Linked Hospital: {hospital}</span>
        </div>
      </div>

      {/* Action */}
      <div className="bloodbank-cont-right">
         <div className="bloodbank-cont-right">
            <span className={`stock ${status}`}>
                {stockText[status]}
            </span>
        </div>

        <div className="bloodbank-action">
          <button className="track-btn" onClick={() => alert(`Calling BloodBank of ${hospital}`)}>☎  Call</button>
        </div>
      </div>
    </div>
  );
}
