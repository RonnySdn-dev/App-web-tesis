export default function Input({ ...props }) {
    return (
        <input
        className="w-full px-4 py-3 border border-light-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition"
        {...props}
        />
    )
}