import './App.css';
import React from "react";
import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom";
import GenerateCertificate from "./components/GenerateCertificate";
import IssueCertificate from "./components/IssueCertificate";
import VerifyCertificate from "./components/VerifyCertificate";
import RevokeCertificate from "./components/RevokeCertificate";
import UploadPdfHash from "./components/UploadPdfHash";
import Menu from "./components/Menu";

const App = () => {
    return (
        <Router>
            <div>
                {/* Modernized Rebranded Branding Nameplate */}
                <h1 className="nameplate">Smart Certificate Management</h1>
                
                <Menu /> 
                
                {/* Main Dashboard Layout Panel */}
                <div className="main-container">
                    
                    {/* Left Element: Pure CSS Dynamic Node Network Animation */}
                    <div className="blockchain-node-monitor">
                        <div className="pulsing-core"></div>
                        <div className="orbit-ring ring-1"></div>
                        <div className="orbit-ring ring-2"></div>
                        <div className="node-status-text">NETWORK LOCALHOST // ACTIVE</div>
                    </div>
                    
                    {/* Center Core: Functional Action Control Hub */}
                    <div className="function-container">
                        <Link to="/generate">
                            <button className="function-button">Generate Certificate</button>
                        </Link>
                        <Link to="/issue">
                            <button className="function-button">Issue Certificate</button>
                        </Link>
                        <Link to="/revoke">
                            <button className="function-button">Revoke Certificate</button>
                        </Link>
                        <Link to="/upload-pdf-hash">
                            <button className="function-button">Generate document hash</button>
                        </Link>
                        <Link to="/verify">
                            <button className="function-button">Verify Certificate</button>
                        </Link>
                    </div>

                    {/* Right Element: Pure CSS Cryptographic Ledger Lock Animation */}
                    <div className="ledger-status-core">
                        <div className="secure-shield">
                            <div className="lock-bar"></div>
                        </div>
                        <div className="data-stream-line line-a"></div>
                        <div className="data-stream-line line-b"></div>
                        <div className="ledger-status-text">LEDGER STATE // SECURE</div>
                    </div>
                </div>

                {/* Secure Routing Sub-App Architecture */}
                <Routes>
                    <Route path="/" element={<div style={{ display: 'none' }} />} /> 
                    <Route path="/issue" element={<IssueCertificate />} />
                    <Route path="/verify" element={<VerifyCertificate />} />
                    <Route path="/revoke" element={<RevokeCertificate />} />
                    <Route path="/generate" element={<GenerateCertificate />} />
                    <Route path="/upload-pdf-hash" element={<UploadPdfHash />} />
                </Routes>
            </div>
        </Router>
    );
};

export default App;