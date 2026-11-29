import { Link, useNavigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import { useState } from "react"
import { AuthErrorBanner, AuthField, AuthPrimaryButton, AuthShell } from "../components/auth/AuthShell"
import { motion } from "framer-motion"
import { ArrowRight, Loader2, Lock, Mail, User } from "lucide-react"

export function Register(){

    const { register } = useAuth()
    const nav = useNavigate()
    const [ err, setErr ] = useState('')
    const [ loading, setLoading ] = useState(false)
    const [ form, setForm ]= useState({ name: '', email: '', password: ''})

    async function onSubmit(e){
        e.preventDefault()
        setErr('')
        setLoading(true)
        try {
            await register(form)
            nav('/dashboard')
        } catch (error) {
            setErr(error.message || 'Registration failed')
        } finally {
            setLoading(false)
        }
    }

    return (
        <AuthShell
            headline={
            <>
                Your resume, 
                <br />
                <em className="italic">intellingently sharpened.</em>
            </>
            }
            subhead={"Drop your PDF, get an ATS score, fix what's weak, and land interviews -- powered by AI."}
        >
            <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            >
                <div className="mb-12">
                    {/* add logo here of size 48 */}
                </div>
                <h1
                    className="font-display text-4xl font-semibold tracking-tight text-ink leading-14"
                >Get started</h1>

                <p className="text-ink-muted mt-2 text-sm">Free to start. No creadit card required.</p>

                <form onSubmit={onSubmit} className="mt-9 space-y-4">
                    <AuthField 
                        label={'Full name'}
                        type="text"
                        autoComplete={'name'}
                        value={form.name}
                        onChange={(v)=>setForm({ ...form, name: v })}
                        placeholder={'Ada Lovelace'}
                        icon={User}
                    />

                    <AuthField 
                        label={'Email'}
                        type="email"
                        autoComplete={'email'}
                        value={form.email}
                        onChange={(v)=>setForm({...form, email: v})}
                        placeholder={'you@example.com'}
                        icon={Mail}
                    />

                    <AuthField 
                        label={'Password'}
                        type="password"
                        autoComplete={'new-password'}
                        value={form.password}
                        onChange={(v)=> setForm({ ...form, password: v })}
                        placeholder={'At least 8 characters'}
                        minLength={8}
                        icon={Lock}
                    />

                    <AuthErrorBanner>{err}</AuthErrorBanner>

                    <div className="pt-1">
                        <AuthPrimaryButton type='submit' disabled={loading}>
                            {loading ? (
                                <>
                                    <Loader2 size={15} className="animate-spin"/> Creating account
                                </>
                            ) : (
                                <>
                                    Create account <ArrowRight size={15} />
                                </>
                            )}
                        </AuthPrimaryButton>
                    </div>
                </form>
                
                <div className="text-sm text-ink-muted text-center mt-8">
                    Already have an account?{' '}
                    <Link 
                        to={'/login'}
                        className="text-accent-strong font-semibold hover:underline"
                    >Sign in</Link>
                </div>
                

                <p className="text-xs text-ink-muted/80 text-center mt-6 leading-relaxed">
                    By creating an account you agree to our terms.
                    <br />
                    We never share your resume data with third parties
                </p>
            </motion.div>
        </AuthShell>
    )
}