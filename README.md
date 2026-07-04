# SmartCert // Decentralized Credential Vault
A blockchain-integrated infrastructure for secure, tamper-proof document hash generation and real-time attestation audits using Ethereum ledger states.

## Overview
SmartCert is a decentralized credential vault engineered to guarantee the absolute authenticity, immutable recording, and public verification of digital certifications. By leveraging localized smart contract states, the platform mitigates document fraud, prevents arbitrary data alteration, and removes reliance on centralized third-party clearinghouses.

This project was engineered as a major academic capstone project, with a core design focus placed on high-performance localized Web3 state control, resilient transaction exception handling, and custom web integration architectures.

## My Contribution
* Formulated the end-to-end cryptographic asset-hashing and state attestation system workflow.
* Authored the core development scripts bridging React component lifecycles to local Hardhat nodes.
* Researched dynamic EVM network migration controls, programmatic chain switching, and Web3 exception states.
* Conducted system integration debugging, environment setup documentation, and portfolio assets creation.

## Key Features
* Cryptographically secured SHA-256 asset hash generation engine.
* Real-time decentralized ledger attestation and transaction confirmation.
* Live status checks tracking active, unissued, and securely revoked parameters.
* Modern web interfaces featuring embedded pure CSS node monitors and cryptographic status tracking.
* Resilient multi-tab wallet network sync providing zero-fault fallback states.

## System Architecture
```text
User → React UI Client → Client-Side Provider → Smart Contract (Hardhat Localhost)
                                                      ↓
                                            State Attestation Storage

React UI handles form state processing, cryptographic hash extraction, and user navigation.

Client-side blockchain abstraction adapters format payload arrays and manage Web3 communication hooks.

Deployed smart contracts strictly police the underlying credential validity and revocation state records.

Tech Stack
Frontend UI Layer: HTML5, CSS3 Grid/Flexbox, JavaScript (ES6+), React.js, React Router

Blockchain Ecosystem: Solidity (Smart Contracts), Hardhat Development Suite, Ethers.js (v6)

Wallet Management: MetaMask Extensible Web3 Extension Integration

Styling Paradigms: Responsive glassmorphic layout wrappers, keyframe-driven UI automation engines

Applications
University registries issuing tamper-proof academic degree attestations.

Professional certification providers automating instant workforce compliance checks.

Legal frameworks validating persistent digital document hashes.

Enterprise human resources departments optimizing automated candidate vetting streams.

Future Improvements
Incorporate role-based client administrative profiles to support organizational access levels.

Implement cross-chain cross-attestation features to accommodate arbitrary Layer-2 testnets.

Build out programmatic bulk CSV parsing tools to process massive batches of asset hashes simultaneously.

## Demo

<img src="client/assets/dashboard.png" alt="SmartCert Dashboard" width="100%" />


