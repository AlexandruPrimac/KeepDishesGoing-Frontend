export default function ErrorScreen({ message }: { message: string }) {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center text-red-500">
            <p>{message}</p>
        </div>
    );
}
