export default function LoadingState({message = "Loading..."}: { message?: string }) {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center text-muted-foreground">
            <p>{message}</p>
        </div>
    );
}
