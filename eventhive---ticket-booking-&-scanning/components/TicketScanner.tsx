
import React, { useEffect, useState } from 'react';

// This is to inform TypeScript about the global Html5QrcodeScanner class
declare const Html5QrcodeScanner: any;

interface TicketScannerProps {
  onVerifyTicket: (ticketId: string) => { status: 'success' | 'error', message: string };
}

const TicketScanner: React.FC<TicketScannerProps> = ({ onVerifyTicket }) => {
  const [scanResult, setScanResult] = useState<{ status: 'success' | 'error', message: string } | null>(null);

  useEffect(() => {
    const scanner = new Html5QrcodeScanner(
      "reader",
      {
        qrbox: {
          width: 250,
          height: 250,
        },
        fps: 5,
      },
      false // verbose
    );

    let isScanning = true;

    const onScanSuccess = (decodedText: string) => {
      if(isScanning) {
        scanner.pause(true);
        isScanning = false;
        const result = onVerifyTicket(decodedText);
        setScanResult(result);
        
        setTimeout(() => {
            setScanResult(null);
            if (!scanner.isScanning) {
                scanner.resume();
            }
            isScanning = true;
        }, 3000);
      }
    };

    const onScanError = (error: string) => {
      // console.warn(error);
    };

    scanner.render(onScanSuccess, onScanError);

    return () => {
      scanner.clear().catch((error: any) => {
        console.error("Failed to clear html5-qrcode-scanner.", error);
      });
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const getResultColor = () => {
    if (!scanResult) return 'bg-gray-700';
    return scanResult.status === 'success' ? 'bg-green-500' : 'bg-red-500';
  };

  return (
    <div className="max-w-lg mx-auto text-center">
      <h2 className="text-3xl font-bold mb-4">Ticket Scanner</h2>
      <p className="text-gray-400 mb-6">Point your camera at a ticket barcode to verify.</p>
      
      <div className="w-full bg-gray-800 rounded-lg shadow-lg overflow-hidden border-4 border-gray-700">
        <div id="reader"></div>
      </div>

      {scanResult && (
        <div className={`mt-6 p-4 rounded-lg text-white font-semibold text-lg transition-all duration-300 ${getResultColor()}`}>
          {scanResult.message}
        </div>
      )}
    </div>
  );
};

export default TicketScanner;
