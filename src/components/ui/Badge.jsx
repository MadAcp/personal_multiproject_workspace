const Badge = ({ children }) => {
    const colors = {
        default: 'bg-gray-100 text-gray-700',
        Work: 'bg-blue-100 text-blue-700',
        Personal: 'bg-green-100 text-green-700',
        'Side Hustle': 'bg-purple-100 text-purple-700'
    };

    return (
        <span className={`px-2 py-1 rounded-md text-xs font-medium ${colors[children] || colors.default}`}>
            {children}
        </span>
    );
};

export default Badge;

