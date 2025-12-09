import React, { useState } from 'react';

const Dashboard = () => {
  const [selectedLoan, setSelectedLoan] = useState(null);
  const [showApplicationModal, setShowApplicationModal] = useState(false);
  const [applicationStatus, setApplicationStatus] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const creditScore = 684;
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

  const [formData, setFormData] = useState({
    loanAmount: '',
    tenure: '',
    purpose: '',
  });

  const handleRowClick = (loan) => setSelectedLoan(loan);
  const handleBack = () => setSelectedLoan(null);

  const handleApplyLoan = () => {
    setShowApplicationModal(true);
    setApplicationStatus(null);
    setFormData({ loanAmount: '', tenure: '', purpose: '' });
  };

  const handleCloseModal = () => {
    setShowApplicationModal(false);
    setApplicationStatus(null);
    setFormData({ loanAmount: '', tenure: '', purpose: '' });
    setIsLoading(false);
  };

  const handleInputChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = () => {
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

  if (selectedLoan) {
    return <LoanDetails loan={selectedLoan} onBack={handleBack} />;
  }

  const totalExposure = loans
    .filter((l) => l.status === 'Active')
    .reduce((sum, l) => sum + l.loanAmount, 0);

  const activeLoans = loans.filter((l) => l.status === 'Active').length;

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 via-white to-blue-50 text-slate-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Header */}
        <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-sky-600">
              Credit Saarthi · Beneficiary
            </p>
            <h1 className="mt-1 text-2xl sm:text-3xl font-semibold text-slate-900">
              Beneficiary Dashboard
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Track your loan history, credit score and apply for a new loan.
            </p>
          </div>
          <button
            onClick={handleApplyLoan}
            className="inline-flex items-center justify-center rounded-xl bg-sky-600 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-sky-200 hover:bg-sky-700 transition"
          >
            + Apply for a Loan
          </button>
        </header>

        {/* Top cards */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          {/* Credit Score */}
          <div className="relative overflow-hidden rounded-2xl border border-sky-100 bg-gradient-to-br from-sky-50 via-white to-sky-100 p-4 shadow-md shadow-sky-100">
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="text-xs text-slate-500">Credit Score</p>
                <p className="text-2xl font-semibold text-slate-900">
                  {creditScore}
                  
                </p>
              </div>
            </div>
            <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-400 via-sky-400 to-blue-500"
                style={{ width: `${creditScore}%` }}
              />
            </div>
            <p className="mt-2 text-[11px] text-slate-500">
              Better scores may help you get faster approvals and better interest rates.
            </p>
          </div>

          {/* Active Loans */}
          <div className="relative overflow-hidden rounded-2xl border border-emerald-100 bg-gradient-to-br from-emerald-50 via-white to-emerald-100 p-4 shadow-md shadow-emerald-100">
            <p className="text-xs text-slate-500 mb-1">Active Loans</p>
            <p className="text-2xl font-semibold text-slate-900">{activeLoans}</p>
            <p className="mt-2 text-[11px] text-slate-500">
              Click on any loan below to see detailed information and repayment schedule.
            </p>
          </div>

          {/* Total Exposure */}
          <div className="relative overflow-hidden rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-blue-100 p-4 shadow-md shadow-blue-100">
            <p className="text-xs text-slate-500 mb-1">Current Exposure</p>
            <p className="text-2xl font-semibold text-slate-900">
              ₹{totalExposure.toLocaleString()}
            </p>
            <p className="mt-2 text-[11px] text-slate-500">
              Plan new loans responsibly based on your income and existing exposure.
            </p>
          </div>
        </section>

        {/* Loan table */}
        <section className="rounded-2xl border border-slate-200 bg-white/90 backdrop-blur-sm shadow-lg shadow-slate-100">
          <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-slate-200">
            <div>
              <h2 className="text-sm sm:text-base font-semibold text-slate-900">
                Previous & Active Loans
              </h2>
              <p className="text-[11px] text-slate-500 mt-1">
                Click on any row to view full loan details.
              </p>
            </div>
          
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-sky-50 text-xs text-sky-700 border-b border-slate-200">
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
                      idx % 2 === 0 ? 'bg-white' : 'bg-slate-50'
                    } hover:bg-sky-50`}
                  >
                    <td className="px-4 sm:px-6 py-3 whitespace-nowrap text-slate-800">
                      ₹{loan.loanAmount.toLocaleString()}
                    </td>
                    <td className="px-4 sm:px-6 py-3 whitespace-nowrap text-slate-700">
                      {loan.tenure}
                    </td>
                    <td className="px-4 sm:px-6 py-3 whitespace-nowrap text-slate-700">
                      {loan.nextInstallment}
                    </td>
                    <td className="px-4 sm:px-6 py-3 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-medium border ${
                          loan.status === 'Active'
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                            : 'bg-slate-100 text-slate-700 border-slate-300'
                        }`}
                      >
                        <span
                          className={`mr-1.5 h-1.5 w-1.5 rounded-full ${
                            loan.status === 'Active'
                              ? 'bg-emerald-500'
                              : 'bg-slate-500'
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
                      className="px-4 sm:px-6 py-6 text-center text-sm text-slate-500"
                    >
                      No loan records found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>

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

const LoanDetails = ({ loan, onBack }) => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 via-white to-blue-50 text-slate-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-700 hover:bg-sky-50 hover:border-sky-200 transition mb-4 shadow-sm"
        >
          ← Back to Dashboard
        </button>

        <div className="rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-100 overflow-hidden">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 px-4 sm:px-6 py-4 border-b border-slate-200 bg-gradient-to-r from-sky-50 via-white to-blue-50">
            <div>
              <p className="text-xs text-slate-500">Loan ID #{loan.id}</p>
              <h2 className="text-lg sm:text-xl font-semibold text-slate-900">
                ₹{loan.loanAmount.toLocaleString()} · {loan.tenure}
              </h2>
            </div>
            <span
              className={`inline-flex items-center rounded-full px-3 py-1 text-[11px] font-semibold border ${
                loan.status === 'Active'
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                  : 'bg-slate-100 text-slate-700 border-slate-300'
              }`}
            >
              <span
                className={`mr-1.5 h-1.5 w-1.5 rounded-full ${
                  loan.status === 'Active' ? 'bg-emerald-500' : 'bg-slate-500'
                }`}
              />
              {loan.status}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 px-4 sm:px-6 py-5">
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
              For any queries or support with this loan, please contact your channel
              partner: <span className="text-slate-800">{loan.channelPartner}</span>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const DetailItem = ({ label, value }) => (
  <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-3">
    <p className="text-[11px] text-slate-500 uppercase tracking-wide">{label}</p>
    <p className="mt-1 text-sm font-medium text-slate-900">{value}</p>
  </div>
);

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
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm">
      <div className="w-full max-w-lg mx-4 rounded-2xl border border-sky-100 bg-white shadow-2xl shadow-sky-100 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200 bg-gradient-to-r from-sky-50 via-white to-blue-50">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-sky-700">
              New Loan Application
            </p>
            <h2 className="text-base font-semibold text-slate-900 mt-1">
              Apply for a new loan
            </h2>
          </div>
          <button
            onClick={onClose}
            className="rounded-full p-2 hover:bg-slate-100 text-slate-500 transition"
          >
            ×
          </button>
        </div>

        <div className="px-5 py-5">
          {/* Form */}
          {!isLoading && !applicationStatus && (
            <div className="space-y-4">
              <div className="rounded-xl border border-sky-100 bg-sky-50 px-3 py-3">
                <p className="text-[11px] text-sky-700">
                  Tip: Lower loan amounts and clear purpose generally increase the chances
                  of faster approval.
                </p>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-medium text-slate-800">
                  Loan Amount (₹)
                </label>
                <input
                  type="number"
                  name="loanAmount"
                  value={formData.loanAmount}
                  onChange={onInputChange}
                  placeholder="Enter loan amount e.g. 15000"
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-medium text-slate-800">Tenure</label>
                <select
                  name="tenure"
                  value={formData.tenure}
                  onChange={onInputChange}
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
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
                <label className="text-xs font-medium text-slate-800">
                  Purpose of Loan
                </label>
                <textarea
                  name="purpose"
                  value={formData.purpose}
                  onChange={onInputChange}
                  rows={3}
                  placeholder="e.g. For business expansion / education / medical emergency..."
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 resize-none"
                />
                <p className="mt-1 text-[10px] text-slate-500">
                  A clear and specific purpose improves your application quality.
                </p>
              </div>

              <div className="flex items-center justify-between pt-2">
                <p className="text-[11px] text-slate-500 max-w-[70%]">
                  By submitting, you allow Credit Saarthi and partner NBFCs to review your
                  profile for this loan.
                </p>
                <button
                  onClick={onSubmit}
                  disabled={!isFormFilled}
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-white shadow-md transition ${
                    !isFormFilled
                      ? 'bg-sky-300 cursor-not-allowed'
                      : 'bg-sky-600 hover:bg-sky-700 shadow-sky-200'
                  }`}
                >
                  Submit
                </button>
              </div>
            </div>
          )}

          {/* Loading */}
          {isLoading && (
            <div className="flex flex-col items-center justify-center py-10 space-y-3">
              <div className="rounded-full bg-sky-50 p-4 border border-sky-200">
                <div className="w-7 h-7 border-2 border-sky-500 border-t-transparent rounded-full animate-spin" />
              </div>
              <p className="text-sm text-slate-800">Processing your application...</p>
              <p className="text-[11px] text-slate-500 text-center max-w-xs">
                Please wait while we evaluate your credit profile.
              </p>
            </div>
          )}

          {/* Approved */}
          {applicationStatus === 'approved' && (
            <div className="flex flex-col items-center justify-center py-8 space-y-4">
              <div className="w-20 h-20 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center">
                <svg className="w-11 h-11 text-emerald-500" viewBox="0 0 24 24">
                  <path
                    fill="currentColor"
                    d="M12 2a10 10 0 1 0 10 10A10.011 10.011 0 0 0 12 2Zm-1 14.59L7.41 13l1.18-1.18L11 14.17l4.41-4.41L16.59 11Z"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-slate-900">Loan Approved!</h3>
              <p className="text-sm text-slate-700 text-center max-w-sm">
                Your loan has been approved. Disbursement will happen within the next
                working day.
              </p>
              <button
                onClick={onClose}
                className="mt-2 inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-semibold text-white shadow-md hover:bg-emerald-600 transition"
              >
                Close
              </button>
            </div>
          )}

          {/* Pending */}
          {applicationStatus === 'pending' && (
            <div className="flex flex-col items-center justify-center py-8 space-y-4">
              <div className="w-20 h-20 rounded-full bg-amber-50 border border-amber-200 flex items-center justify-center">
                <div className="w-8 h-8 border-2 border-amber-400 border-t-transparent rounded-full animate-spin" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900">
                Application Under Process
              </h3>
              <p className="text-sm text-slate-700 text-center max-w-sm">
                Your application is under review. We will notify you once the decision is
                taken.
              </p>
              <button
                onClick={onClose}
                className="mt-2 inline-flex items-center gap-2 rounded-xl bg-slate-800 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-900 transition"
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

export default Dashboard;



