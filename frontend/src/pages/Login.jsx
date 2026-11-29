import { Link, useNavigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import { useState } from "react"
import { AuthErrorBanner, AuthField, AuthPrimaryButton, AuthShell } from "../components/auth/AuthShell"
import { motion } from "motion/react"
import { ArrowRight, Loader2, Lock, Mail } from "lucide-react"

export function Login(){

    const { login } = useAuth()
    const nav = useNavigate()
    const [ form, setForm ] = useState({ email: '', password: '' })
    const [ err, setErr ] = useState('')
    const [ loading, setLoading ] = useState(false)

    async function onSubmit(e) {
        e.preventDefault()
        setErr('')
        setLoading(true)
        console.log(form)
        try {
            await login(form)
            nav('/dashboard')
        } catch (e) {
            setErr(e.message || 'Login failed')
        } finally {
            setLoading(false)
        }
    }

    return (
        <AuthShell
            headline={
                <>
                    Sharpen your resume,
                    <br /> 
                    <em className="italic">with intelligence.</em>
                </>
            }
            subhead={"Score against ATS, fix weak bullets, and ship a stronger version of yourself in minutes."}
        >
            <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
                <div className="mb-12">
                    {/* Logo of size 48 */}
                </div>

                <h1
                    className="font-display text-4xl font-semibold tracking-tight text-(--ink) leading-14"
                >Welcome back</h1>
                <p className="text-(--ink-muted) mt-2 text-base">
                    Sign in to keep sharpening your resume.
                </p>

                <form onSubmit={onSubmit} className="mt-9 space-y-4">
                    <AuthField 
                        label={'Email'}
                        type="email"
                        autoComplete={'email'}
                        value={form.email}
                        onChange={(v)=> setForm({ ...form, email: v})}
                        placeholder={"you@example.com"}
                        icon={Mail}
                    />

                    <AuthField 
                        label={'Password'}
                        type="password"
                        autoComplete={'current-password'}
                        value={form.password}
                        onChange={(v)=>setForm({ ...form, password:v})}
                        placeholder={'••••••••'}
                        icon={Lock}
                        extra={
                            <button
                                type="button"
                                className="text-xs text-(--accent-strong) font-semibold hover:underline cursor-pointer"   
                            >Forget?</button>
                        }
                    />

                    <AuthErrorBanner>{err}</AuthErrorBanner>

                    <div className="pt-1">
                        <AuthPrimaryButton type='submit' disabled={loading}>
                            {loading ? (
                                <>
                                    <Loader2 size={15} className="animate-spin" />
                                    Signing in...
                                </>
                            ) : (
                                <>
                                    Sign in <ArrowRight size={15} />
                                </>
                            )}
                        </AuthPrimaryButton>
                    </div>
                </form>

                <div className="text-sm text-ink-muted text-center mt-8">
                    Don't have an account?{' '}
                    <Link
                        to={'/register'}
                        className="text-accent-strong font-semibold hover:underline"
                    >Create one</Link>
                </div>
            </motion.div>
        </AuthShell>
    )
}