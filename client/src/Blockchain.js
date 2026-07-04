
import { ethers, BrowserProvider } from "ethers";
import CertificateRegistry from "./CertificateRegistry.json";

const contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";
const abi = CertificateRegistry.abi;

export const getBlockchain = async () => {
    if (window.ethereum) {
        try {
            // Request account access
            await window.ethereum.request({ method: 'eth_requestAccounts' });
            
            // Force MetaMask to switch to Hardhat Localhost (Chain ID: 31337 / 0x7a69 in hex)
            try {
                await window.ethereum.request({
                    method: 'wallet_switchEthereumChain',
                    params: [{ chainId: '0x7a69' }], 
                });
            } catch (switchError) {
                // This error code means the chain has not been added to MetaMask yet
                if (switchError.code === 4902) {
                    await window.ethereum.request({
                        method: 'wallet_addEthereumChain',
                        params: [{
                            chainId: '0x7a69',
                            chainName: 'Hardhat Localhost',
                            nativeCurrency: { name: 'ETH', symbol: 'ETH', decimals: 18 },
                            rpcUrls: ['http://127.0.0.1:8545'],
                        }],
                    });
                } else {
                    throw switchError;
                }
            }

            const provider = new BrowserProvider(window.ethereum);
            const signer = await provider.getSigner();
            const certificateContract = new ethers.Contract(contractAddress, abi, signer);
            
            return { certificateContract, signer };
        } catch (error) {
            console.error("Blockchain connection error:", error);
            return null;
        }
    }
    return null;
};
