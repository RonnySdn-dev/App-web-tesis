export default function Button({ children, ...props }) {
    return (
        <button
        className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary-600 transition font-semibold"
        {...props}
        >
        {children}
        </button>
    )
}