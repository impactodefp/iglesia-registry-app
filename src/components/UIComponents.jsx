import React from 'react';

export const LeaderBadge = ({ isLeader }) => {
  if (!isLeader) {
    return <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-gray-200 text-gray-800">No</span>;
  }
  return <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-yellow-100 text-yellow-800">Sí</span>;
};

export const StatusBadge = ({ status }) => {
  const colors = {
    'Miembro': 'bg-indigo-100 text-indigo-800',
    'Visitante': 'bg-green-100 text-green-800',
  };

  return (
    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${colors[status] || 'bg-gray-200 text-gray-800'}`}>
      {status}
    </span>
  );
};

export const Th = ({ children }) => (
  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
    {children}
  </th>
);

export const Td = ({ children, className = '' }) => (
  <td className={`px-6 py-4 whitespace-nowrap text-sm text-gray-700 ${className}`}>
    {children}
  </td>
);

export const TabButton = ({ isActive, onClick, children }) => (
  <button
    onClick={onClick}
    className={`px-6 py-3 text-sm font-medium transition duration-200 ${
      isActive
        ? 'border-b-4 border-indigo-600 text-indigo-600 bg-white shadow-inner'
        : 'text-gray-500 hover:text-indigo-600 hover:bg-gray-100'
    }`}
  >
    {children}
  </button>
);

export const Toast = ({ message, type = 'info', onClose }) => {
  const colors = {
    info: 'bg-blue-50 border-blue-200 text-blue-800',
    success: 'bg-green-50 border-green-200 text-green-800',
    warning: 'bg-yellow-50 border-yellow-200 text-yellow-800',
    error: 'bg-red-50 border-red-200 text-red-800',
  };

  React.useEffect(() => {
    const timer = setTimeout(onClose, 5000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className={`fixed top-4 right-4 p-4 rounded-lg border-l-4 ${colors[type]} shadow-lg z-50 max-w-md`}>
      <div className="flex justify-between items-start">
        <p className="font-medium">{message}</p>
        <button onClick={onClose} className="text-xl font-bold ml-4">×</button>
      </div>
    </div>
  );
};

export const Spinner = () => (
  <div className="flex items-center justify-center">
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
  </div>
);

export const Card = ({ children, className = '' }) => (
  <div className={`p-6 bg-white shadow-xl rounded-2xl ${className}`}>
    {children}
  </div>
);

export const Modal = ({ isOpen, title, children, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-2xl max-w-md w-full mx-4">
        <div className="flex justify-between items-center p-6 border-b">
          <h2 className="text-xl font-bold text-gray-800">{title}</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700 text-2xl">×</button>
        </div>
        <div className="p-6">
          {children}
        </div>
      </div>
    </div>
  );
};
