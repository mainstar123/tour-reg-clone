'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface RegistrationSummary {
  tournamentId: string;
  tournamentName: string;
  teams: Array<{
    name: string;
    ageGroup: string;
    classification?: string;
  }>;
  fee: number;
}

export default function PaymentSuccess() {
  const [registrationData, setRegistrationData] = useState<RegistrationSummary[]>([]);
  const [totalAmount, setTotalAmount] = useState(0);
  const [confirmationNumber, setConfirmationNumber] = useState('');

  useEffect(() => {
    // In a real app, this would come from the payment processor
    const mockRegistrationData: RegistrationSummary[] = [
      {
        tournamentId: '1',
        tournamentName: 'Perfect Game Spring Championship',
        teams: [
          { name: 'Lightning 17U', ageGroup: '17U' },
          { name: 'Lightning 13U Majors', ageGroup: '13U', classification: 'Majors' }
        ],
        fee: 700
      },
      {
        tournamentId: '2',
        tournamentName: 'Perfect Game Summer Elite Series',
        teams: [
          { name: 'Lightning 15U', ageGroup: '15U' },
          { name: 'Lightning 13U AAA', ageGroup: '13U', classification: 'AAA' }
        ],
        fee: 900
      }
    ];

    const total = mockRegistrationData.reduce((sum, reg) => sum + reg.fee, 0);
    const confNumber = 'PG' + Date.now().toString().slice(-8);

    setRegistrationData(mockRegistrationData);
    setTotalAmount(total);
    setConfirmationNumber(confNumber);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                <i className="ri-trophy-line text-white text-xl"></i>
              </div>
              <div className="font-['Pacifico'] text-2xl text-blue-600">Perfect Game Registration</div>
            </div>
            <nav className="flex space-x-8">
              <Link href="/" className="text-gray-700 hover:text-blue-600 cursor-pointer">Home</Link>
              <Link href="/tournaments" className="text-gray-700 hover:text-blue-600 cursor-pointer">Tournaments</Link>
              <Link href="/contact" className="text-gray-700 hover:text-blue-600 cursor-pointer">Contact</Link>
            </nav>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Success Message */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <i className="ri-check-line text-green-600 text-4xl"></i>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Registration Successful!</h1>
          <p className="text-lg text-gray-600">Your teams have been successfully registered for Perfect Game tournaments.</p>
        </div>

        {/* Confirmation Details */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <div className="flex items-center justify-between mb-6 pb-4 border-b">
            <div>
              <h2 className="text-xl font-semibold text-gray-900">Registration Confirmation</h2>
              <p className="text-gray-600">Keep this information for your records</p>
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-500">Confirmation Number</div>
              <div className="text-lg font-bold text-blue-600">{confirmationNumber}</div>
            </div>
          </div>

          {/* Registration Summary */}
          <div className="space-y-6">
            {registrationData.map((registration, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="font-semibold text-gray-900">{registration.tournamentName}</h3>
                  <span className="text-green-600 font-semibold">${registration.fee}</span>
                </div>
                
                <div className="space-y-2">
                  {registration.teams.map((team, teamIndex) => (
                    <div key={teamIndex} className="flex items-center justify-between bg-blue-50 rounded p-2 text-sm">
                      <div className="flex items-center">
                        <i className="ri-team-line text-blue-600 mr-2"></i>
                        <span className="font-medium">{team.name}</span>
                        <span className="text-gray-600 ml-2">• {team.ageGroup}</span>
                        {team.classification && (
                          <span className="text-gray-600">• {team.classification}</span>
                        )}
                      </div>
                      <span className="text-green-600 font-medium">Registered</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Payment Summary */}
          <div className="mt-6 pt-6 border-t">
            <div className="flex justify-between items-center">
              <span className="text-lg font-semibold text-gray-900">Total Paid:</span>
              <span className="text-2xl font-bold text-green-600">${totalAmount}</span>
            </div>
            <div className="text-sm text-gray-500 text-right mt-1">
              Payment processed successfully
            </div>
          </div>
        </div>

        {/* Next Steps */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
          <h3 className="text-lg font-semibold text-blue-900 mb-3">What's Next?</h3>
          <div className="space-y-3 text-blue-800">
            <div className="flex items-start">
              <i className="ri-mail-line text-blue-600 mr-3 mt-0.5 flex-shrink-0"></i>
              <div>
                <div className="font-medium">Confirmation emails sent</div>
                <div className="text-sm text-blue-700">Check your email for detailed registration confirmations and tournament information.</div>
              </div>
            </div>
            <div className="flex items-start">
              <i className="ri-calendar-check-line text-blue-600 mr-3 mt-0.5 flex-shrink-0"></i>
              <div>
                <div className="font-medium">Tournament schedules</div>
                <div className="text-sm text-blue-700">Game schedules will be released 1-2 weeks before each tournament.</div>
              </div>
            </div>
            <div className="flex items-start">
              <i className="ri-user-settings-line text-blue-600 mr-3 mt-0.5 flex-shrink-0"></i>
              <div>
                <div className="font-medium">Team management</div>
                <div className="text-sm text-blue-700">You can update rosters and team information in your Perfect Game account.</div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button 
            onClick={() => window.print()}
            className="bg-white border border-gray-300 text-gray-700 px-6 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors cursor-pointer whitespace-nowrap flex items-center justify-center"
          >
            <i className="ri-printer-line mr-2"></i>
            Print Confirmation
          </button>
          
          <Link 
            href="/"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors cursor-pointer whitespace-nowrap flex items-center justify-center"
          >
            <i className="ri-home-line mr-2"></i>
            Back to Registration
          </Link>
          
          <button className="bg-green-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-green-700 transition-colors cursor-pointer whitespace-nowrap flex items-center justify-center">
            <i className="ri-user-line mr-2"></i>
            View Perfect Game Account
          </button>
        </div>

        {/* Support Info */}
        <div className="text-center mt-8 pt-8 border-t">
          <p className="text-gray-600 mb-2">Need help? Contact Perfect Game support:</p>
          <div className="flex justify-center items-center space-x-6 text-sm">
            <div className="flex items-center text-gray-600">
              <i className="ri-phone-line mr-1"></i>
              (855) 346-2094
            </div>
            <div className="flex items-center text-gray-600">
              <i className="ri-mail-line mr-1"></i>
              support@perfectgame.org
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}