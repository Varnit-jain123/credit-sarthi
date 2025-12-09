import React, { useState } from 'react';
import {
  CheckCircle,
  X,
  ArrowLeft,
  Loader2,
  CreditCard,
  Clock3,
  TrendingUp,
} from 'lucide-react';
import Navbar from '../Navbar';

const BeneficiaryDashboard = ({ loggedInUser, onLogout }) => {
  const [selectedLoan, setSelectedLoan] = useState(null);
  const [showApplicationModal, setShowApplicationModal] = useState(false);
  const [applicationStatus, setApplicationStatus] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const [formData, setFormData] = useState({
    loanAmount: '',
    tenure: '',
    purpose: '',
  });

  // Hardcoded data (you can later connect this to API / Supabase)
  const creditScore = 542;
  const loans = [
    {
      id: 1,
      loanAmount: 50000,
      tenure: '24 months',
      nextInstallment: '2025-01-15',
      status: 'Active',
      interestRate: '12%',
      channelPartner: 'ABC Finance Ltd.',
      purpose: 'Home Renovation',
    },
    {
      id: 2,
      loanAmount: 15000,
      tenure: '12 months',
      nextInstallment: 'N/A',
      status: 'Closed',
      interestRate: '10%',
      channelPartner: 'XYZ Credit Co.',
      purpose: 'Education',
    },
    {
      id: 3,
      loanAmount: 30000,
      tenure: '18 months',
      nextInstallment: '2025-01-20',
      status: 'Active',
      interestRate: '11.5%',
      channelPartner: 'ABC Finance Ltd.',
      purpose: 'Medical Emergency',
    },
  ];

  const activeLoans = loans.filter((l) => l.status === 'Active');
  const totalExposure = loans
    .filter((l) => l.status === 'Active')
    .reduce((sum, l) => sum + l.loanAmount, 0);

  const handleRowClick = (loan) => {
    setSelectedLoan(loan);
  };

  const handleBack = () => {
    setSelectedLoan(null);
  };

  const handleApplyLoan = () => {
    setShowApplicationModal(true);
    setApplicationStatus(null);
    setFormData({ loanAmount: '', tenure: '', purpose: '' });
  };

  const handleCloseModal = () => {
    setShowApplicationModal(false);
    setApplicationStatus(null);
    setIsLoading(false);
    setFormData({ loanAmount: '', tenure: '', purpose: '' });
  };

  const handleInputChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.loanAmount || !formData.tenure || !formData.purpose) {
      alert('Please fill all fields');
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      const loanAmount = parseFloat(formData.loanAmount);

      if (loanAmount < 20000 && creditScore > 70) {
        setApplicationStatus('approved');
      } else {
        setApplicationStatus('pending');
      }
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <Navbar loggedInUser={loggedInUser} onLogout={onLogout} />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Top header */}
        {!selectedLoan && (
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-blue-400">
                Credit Saarthi · Beneficiary
              </p>
              <h1 className="mt-1 text-2xl sm:text-3xl font-semibold text-white">
                Welcome back,{' '}
                <span className="text-blue-300">
                  {loggedInUser?.name || 'Beneficiary'}
                </span>
              </h1>
              <p className="mt-1 text-sm text-slate-400">
                Track your loans, check your score, and apply for additional support.
              </p>
            </div>
            <div className="flex items-center gap-3 self-start sm:self-auto">
              <button
                onClick={onLogout}
                className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/60 px-4 py-2 text-xs font-medium text-slate-200 hover:bg-slate-800 transition"
              >
                <X className="w-4 h-4" />
                Logout
              </button>
            </div>
          </div>
        )}

        {/* If a loan is selected, show details view */}
        {selectedLoan ? (
          <LoanDetailsView loan={selectedLoan} onBack={handleBack} />
        ) : (
          <>
            {/* Top overview cards */}
            <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              {/* Credit Score Card */}
              <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900 to-slate-950 p-4 shadow-lg shadow-blue-500/10">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="rounded-xl bg-blue-500/10 p-2">
                      <CreditCard className="w-5 h-5 text-blue-400" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-400">Credit Score</p>
                      <p className="text-xl font-semibold text-white">
                        {creditScore}
                        <span className="ml-1 text-xs text-slate-400">/100</span>
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full bg-blue-500/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-blue-300">
                    {creditScore >= 80
                      ? 'Excellent'
                      : creditScore >= 60
                      ? 'Good'
                      : 'Needs Improvement'}
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-emerald-400 via-blue-400 to-blue-500"
                    style={{ width: `${creditScore}%` }}
                  />
                </div>
                <p className="mt-2 text-[11px] text-slate-400">
                  Higher scores improve chances of quick approval and lower interest rates.
                </p>
              </div>

              {/* Active Loans */}
              <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-gradient-to-br from-emerald-900/10 to-slate-950 p-4 shadow-lg shadow-emerald-500/10">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="rounded-xl bg-emerald-500/10 p-2">
                      <TrendingUp className="w-5 h-5 text-emerald-400" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-400">Active Loans</p>
                      <p className="text-xl font-semibold text-white">
                        {activeLoans.length}
                      </p>
                    </div>
                  </div>
                  <p className="text-xs text-emerald-300">
                    {activeLoans.length > 0 ? 'On Track' : 'No Active Loans'}
                  </p>
                </div>
                <p className="text-[11px] text-slate-400">
                  Tap on a loan below to see repayment schedule, partner details and more.
                </p>
              </div>

              {/* Total Exposure */}
              <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-gradient-to-br from-indigo-900/10 to-slate-950 p-4 shadow-lg shadow-indigo-500/10">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="rounded-xl bg-indigo-500/10 p-2">
                      <Clock3 className="w-5 h-5 text-indigo-400" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-400">Current Exposure</p>
                      <p className="text-xl font-semibold text-white">
                        ₹{totalExposure.toLocaleString()}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={handleApplyLoan}
                    className="inline-flex items-center gap-1 rounded-full bg-indigo-500 px-3 py-1 text-[11px] font-semibold text-white shadow-md hover:bg-indigo-600 transition"
                  >
                    + New Loan
                  </button>
                </div>
                <p className="text-[11px] text-slate-400">
                  Plan new credit responsibly based on your income and repayment capacity.
                </p>
              </div>
            </section>

            {/* Previous loans table */}
            <section className="rounded-2xl border border-slate-800 bg-slate-950/70 backdrop-blur-sm shadow-xl shadow-slate-900/40">
              <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-slate-800">
                <div>
                  <h2 className="text-sm sm:text-base font-semibold text-white">
                    Previous & Active Loans
                  </h2>
                  <p className="text-[11px] text-slate-400 mt-1">
                    Click any loan row to view full details and repayment information.
                  </p>
                </div>
                <button
                  onClick={handleApplyLoan}
                  className="hidden sm:inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white shadow-md hover:bg-blue-700 transition"
                >
                  <CreditCard className="w-4 h-4" />
                  Apply for New Loan
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="min-w-full text-sm">
                  <thead>
                    <tr className="bg-slate-900/60 text-xs text-slate-400">
                      <th className="px-4 sm:px-6 py-3 text-left font-medium">Loan Amount</th>
                      <th className="px-4 sm:px-6 py-3 text-left font-medium">Tenure</th>
                      <th className="px-4 sm:px-6 py-3 text-left font-medium">
                        Next Installment
                      </th>
                      <th className="px-4 sm:px-6 py-3 text-left font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {loans.map((loan, idx) => (
                      <tr
                        key={loan.id}
                        onClick={() => handleRowClick(loan)}
                        className={`cursor-pointer transition ${
                          idx % 2 === 0 ? 'bg-slate-950' : 'bg-slate-900/40'
                        } hover:bg-slate-800/80`}
                      >
                        <td className="px-4 sm:px-6 py-3 whitespace-nowrap text-slate-50">
                          ₹{loan.loanAmount.toLocaleString()}
                        </td>
                        <td className="px-4 sm:px-6 py-3 whitespace-nowrap text-slate-200">
                          {loan.tenure}
                        </td>
                        <td className="px-4 sm:px-6 py-3 whitespace-nowrap text-slate-300">
                          {loan.nextInstallment}
                        </td>
                        <td className="px-4 sm:px-6 py-3 whitespace-nowrap">
                          <span
                            className={`inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-medium ${
                              loan.status === 'Active'
                                ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/30'
                                : 'bg-slate-700/40 text-slate-200 border border-slate-600'
                            }`}
                          >
                            <span
                              className={`mr-1 h-1.5 w-1.5 rounded-full ${
                                loan.status === 'Active'
                                  ? 'bg-emerald-400'
                                  : 'bg-slate-400'
                              }`}
                            />
                            {loan.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                    {loans.length === 0 && (
                      <tr>
                        <td
                          colSpan={4}
                          className="px-4 sm:px-6 py-6 text-center text-sm text-slate-400"
                        >
                          No loan history found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </section>
          </>
        )}
      </main>

      {/* New Loan Application Modal */}
      {showApplicationModal && (
        <LoanApplicationModal
          formData={formData}
          isLoading={isLoading}
          applicationStatus={applicationStatus}
          onInputChange={handleInputChange}
          onSubmit={handleSubmit}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
};

// Loan Details View (beautiful full card)
const LoanDetailsView = ({ loan, onBack }) => {
  return (
    <section className="mt-4">
      <button
        onClick={onBack}
        className="inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/80 px-3 py-1.5 text-xs text-slate-200 hover:bg-slate-800 transition mb-4"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Dashboard
      </button>

      <div className="rounded-2xl border border-slate-800 bg-slate-950/80 shadow-xl shadow-slate-900/40 overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 px-4 sm:px-6 py-4 border-b border-slate-800 bg-gradient-to-r from-slate-900 via-slate-950 to-slate-900">
          <div>
            <p className="text-xs text-slate-400">Loan ID #{loan.id}</p>
            <h2 className="text-lg sm:text-xl font-semibold text-white">
              ₹{loan.loanAmount.toLocaleString()} · {loan.tenure}
            </h2>
          </div>
          <span
            className={`inline-flex items-center rounded-full px-3 py-1 text-[11px] font-semibold border ${
              loan.status === 'Active'
                ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/40'
                : 'bg-slate-700/40 text-slate-200 border-slate-600'
            }`}
          >
            <span
              className={`mr-1.5 h-1.5 w-1.5 rounded-full ${
                loan.status === 'Active'
                  ? 'bg-emerald-400'
                  : 'bg-slate-400'
              }`}
            />
            {loan.status}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 px-4 sm:px-6 py-5">
          <DetailItem label="Loan Amount" value={`₹${loan.loanAmount.toLocaleString()}`} />
          <DetailItem label="Tenure" value={loan.tenure} />
          <DetailItem label="Interest Rate" value={loan.interestRate} />
          <DetailItem label="Channel Partner" value={loan.channelPartner} />
          <DetailItem label="Purpose of Loan" value={loan.purpose} />
          {loan.status === 'Active' && (
            <DetailItem label="Next Installment Date" value={loan.nextInstallment} />
          )}
        </div>

        <div className="px-4 sm:px-6 pb-5">
          <p className="text-[11px] text-slate-500">
            For any discrepancy or support with this loan, please contact your channel
            partner: <span className="text-slate-200">{loan.channelPartner}</span>.
          </p>
        </div>
      </div>
    </section>
  );
};

const DetailItem = ({ label, value }) => (
  <div className="rounded-xl border border-slate-800 bg-slate-900/70 px-3 py-3">
    <p className="text-[11px] text-slate-400 uppercase tracking-wide">{label}</p>
    <p className="mt-1 text-sm font-medium text-slate-50">{value}</p>
  </div>
);

// Loan Application Modal (full-screen with attractive UI)
const LoanApplicationModal = ({
  formData,
  isLoading,
  applicationStatus,
  onInputChange,
  onSubmit,
  onClose,
}) => {
  const isFormFilled =
    formData.loanAmount.trim() && formData.tenure.trim() && formData.purpose.trim();

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/70 backdrop-blur-sm">
      <div className="w-full max-w-lg mx-4 rounded-2xl border border-slate-800 bg-slate-950 shadow-2xl shadow-blue-900/40 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800 bg-gradient-to-r from-blue-600/10 via-slate-900 to-slate-950">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-blue-400">
              New Loan Application
            </p>
            <h2 className="text-base font-semibold text-white mt-1">
              Apply for additional financial support
            </h2>
          </div>
          <button
            onClick={onClose}
            className="rounded-full p-2 hover:bg-slate-800 text-slate-300 transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="px-5 py-5">
          {/* Initial Form */}
          {!isLoading && !applicationStatus && (
            <form onSubmit={onSubmit} className="space-y-4">
              <div className="rounded-xl border border-blue-500/20 bg-blue-500/5 px-3 py-3 mb-1">
                <p className="text-[11px] text-blue-300">
                  Tip: Smaller requested amounts with good credit score have higher
                  chances of instant approval.
                </p>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-medium text-slate-200">
                  Loan Amount (₹)
                </label>
                <input
                  type="number"
                  name="loanAmount"
                  value={formData.loanAmount}
                  onChange={onInputChange}
                  placeholder="Enter loan amount e.g. 15000"
                  className="w-full rounded-lg border border-slate-800 bg-slate-900/80 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-medium text-slate-200">Tenure</label>
                <select
                  name="tenure"
                  value={formData.tenure}
                  onChange={onInputChange}
                  className="w-full rounded-lg border border-slate-800 bg-slate-900/80 px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select tenure</option>
                  <option value="6 months">6 months</option>
                  <option value="12 months">12 months</option>
                  <option value="18 months">18 months</option>
                  <option value="24 months">24 months</option>
                  <option value="36 months">36 months</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-medium text-slate-200">
                  Purpose of Loan
                </label>
                <textarea
                  name="purpose"
                  value={formData.purpose}
                  onChange={onInputChange}
                  rows={3}
                  placeholder="e.g. To purchase new equipment for my small business..."
                  className="w-full rounded-lg border border-slate-800 bg-slate-900/80 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                />
                <p className="mt-1 text-[10px] text-slate-500">
                  Clear, specific purpose improves chances of approval.
                </p>
              </div>

              <div className="flex items-center justify-between pt-2">
                <p className="text-[11px] text-slate-500 max-w-[70%]">
                  By submitting, you agree to allow Credit Saarthi & partner NBFCs to
                  review your profile.
                </p>
                <button
                  type="submit"
                  disabled={!isFormFilled}
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-white shadow-md transition ${
                    !isFormFilled
                      ? 'bg-blue-400/40 cursor-not-allowed'
                      : 'bg-blue-600 hover:bg-blue-700'
                  }`}
                >
                  Submit
                </button>
              </div>
            </form>
          )}

          {/* Loading State */}
          {isLoading && (
            <div className="flex flex-col items-center justify-center py-10 space-y-3">
              <div className="rounded-full bg-slate-900/80 p-4 border border-slate-800">
                <Loader2 className="w-7 h-7 animate-spin text-blue-400" />
              </div>
              <p className="text-sm text-slate-200">Processing your application...</p>
              <p className="text-[11px] text-slate-500 text-center max-w-xs">
                Please wait while we evaluate your credit profile and loan request.
              </p>
            </div>
          )}

          {/* Approved State */}
          {applicationStatus === 'approved' && (
            <div className="flex flex-col items-center justify-center py-8 space-y-4">
              <div className="w-20 h-20 rounded-full bg-emerald-500/10 border border-emerald-500/40 flex items-center justify-center">
                <CheckCircle className="w-11 h-11 text-emerald-400" />
              </div>
              <h3 className="text-lg font-semibold text-white">Loan Approved!</h3>
              <p className="text-sm text-slate-300 text-center max-w-sm">
                Your loan is approved. Disbursement of the amount will happen within the
                next working day.
              </p>
              <button
                onClick={onClose}
                className="mt-2 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white shadow-md hover:bg-emerald-700 transition"
              >
                Close
              </button>
            </div>
          )}

          {/* Pending State */}
          {applicationStatus === 'pending' && (
            <div className="flex flex-col items-center justify-center py-8 space-y-4">
              <div className="w-20 h-20 rounded-full bg-amber-500/10 border border-amber-500/40 flex items-center justify-center">
                <Clock3 className="w-10 h-10 text-amber-400" />
              </div>
              <h3 className="text-lg font-semibold text-white">
                Application Under Process
              </h3>
              <p className="text-sm text-slate-300 text-center max-w-sm">
                Your application is under review by the Credit Saarthi team. We will
                notify you on completion.
              </p>
              <button
                onClick={onClose}
                className="mt-2 inline-flex items-center gap-2 rounded-xl bg-slate-800 px-4 py-2 text-xs font-semibold text-slate-100 hover:bg-slate-700 transition"
              >
                Close
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BeneficiaryDashboard;
