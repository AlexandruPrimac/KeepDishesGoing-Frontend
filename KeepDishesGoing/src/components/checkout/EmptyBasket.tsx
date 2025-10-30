// components/basket/EmptyBasket.tsx

/**
 * Displayed when the user's basket contains no items
 */
export default function EmptyBasket() {
    return (
        <main className="flex-grow flex flex-col items-center justify-center text-muted-foreground">
            <p>Your basket is empty.</p>
        </main>
    );
}