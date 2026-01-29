const LoadMoreButton = ({ onClick, disabled }) => {
    return (
        <button
            className="p-2 mt-4 rounded-full bg-blue-400 text-white hover:bg-blue-600"
            onClick={onClick} disabled={disabled}>Load More</button>
    )
}
export default LoadMoreButton;