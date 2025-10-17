import {useSecuredMessage} from "../hooks/useSecuredMessage.ts"
import {useContext} from "react"
import SecurityContext from "../context/SecurityContext.ts"

export function SecuredPage() {
    const {isLoading, isError, message} = useSecuredMessage()
    const {loggedInUser} = useContext(SecurityContext)

    if (isLoading) return <div>Loading...</div>
    if (isError || !message) return <div>Error!</div>

    return (
        <div style={{fontSize: '3rem', textAlign: 'center', marginTop: '2rem'}}>
            <p>{message.message} for {loggedInUser?.name}</p>

            {loggedInUser?.roles?.length ? (
                <p style={{fontSize: '1.4rem', color: '#666'}}>
                    Roles: {loggedInUser.roles.join(', ')}
                </p>
            ) : (
                <p style={{fontSize: '1.2rem', color: '#999'}}>
                    No roles assigned
                </p>
            )}
        </div>
    )
}