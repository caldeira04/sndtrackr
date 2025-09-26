
interface PasswordResetTemplateProps {
    username: string
    resetUrl: string
}

export function ResetPasswordTemplate({ username, resetUrl }: PasswordResetTemplateProps) {
    return (
        <div>
            <p>olá {username}, o link para redefinição da sua senha é este: <a href={resetUrl}>{resetUrl}</a></p>
            <p>lembrando que o link tem duração de 1h, após este tempo será necessário solicitar outro link</p>
            <p>a equipe sndtrackr agradece o contato!</p>
        </div>
    )
}
