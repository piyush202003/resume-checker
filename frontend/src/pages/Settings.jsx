import { useState } from "react"
import { PageHeader } from "../components/layout/PageHeader"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/Tabs"
import { useAuth } from "../context/AuthContext"
import { useToast } from "../context/UIContext"
import { Card, CardDescription, CardHeader, CardTitle } from "../components/ui/Card"
import { Input } from "../components/ui/Input"
import { Button } from "../components/ui/Button"
import { useTheme } from "../context/ThemeContext"
import { Check, Moon, Sun } from "lucide-react"
import { authApi } from "../api/auth"


function FieldLabel({ children }){
    return (
        <label className="text-xs font-medium text-ink-muted mb-1.5 block">
            {children}
        </label>
    )
}

function ProfileSection(){
    const { user, updateProfile } = useAuth()
    const toast = useToast()
    const [ name, setName ] = useState(user?.name || '')
    const [ saving, setSaving ] = useState(false)

    const dirty = name.trim() !== (user?.name || '') && name.trim().length > 0


    async function onSave(e){
        e.preventDefault()
        if(!dirty) return 
        setSaving(true)
        try {
            await updateProfile({ name: name.trim() })
            toast.success('Profile updated')
        } catch (err) {
            toast.error("Couldn't update profile ", err?.message)
        } finally {
            setSaving(false)
        }
    }

    return (
        <Card padding='lg' className='max-w-2xl'>
            <CardHeader>
                <div>
                    <CardTitle className={'text-base'}>Profile</CardTitle>
                    <CardDescription className={'mt-1'}>
                        Your display name appears on the dashboard greeting and on your resumes.
                    </CardDescription>
                </div>
            </CardHeader>

            <form onSubmit={onSave} className="space-y-4">
                <div className="flex items-center gap-4">
                    <div className="size-14 rounded-full bg-accent-soft text-accent-strong font-semibold flex items-center justify-center text-lg ring-2 ring-surface shrink-0">
                        {(user?.name?.[0] || '?').toUpperCase()}
                    </div>

                    <div className="text-xs text-ink-muted">
                        Avatar is generated from your initial.
                    </div>
                </div>

                <div>
                    <FieldLabel>Full Name</FieldLabel>
                    <Input 
                        value={name}
                        onChange={(e)=>setName(e.target.value)}
                        maxLength={80}
                        placeholder='Your name'
                    />
                </div>

                <div>
                    <FieldLabel>Email</FieldLabel>
                    <Input value={user?.email || ''} disabled />
                    <p className="text-xs text-ink-muted mt-1.5">
                        Email chhanges aren&apos;t supported yet.
                    </p>
                </div>

                <div className="flex justify-end pt-2">
                    <Button type='submit' disabled={!dirty || saving}>
                        {saving ? 'Saving...' : 'Save changes'}
                    </Button>
                </div>
            </form>
        </Card>
    )
}

function ThemeOption({ value, label, icon: Icon, current, onSelect}){
    const active = current == value

    return (
        <button
            type="button"
            onClick={()=>onSelect(value)}
            className={`relative flex-1 flex flex-col items-start gap-3 p-4 rounded-2xl border text-left transition-all ${
                active ? 'border-accent bg-accent-soft' : 'border-border bg-surface hover:bg-surface-2 cursor-pointer'
            }]`}
        >
            <div className={`size-9 rounded-xl flex items-center justify-center ${active ? 'bg-accent-strong text-white' : 'text-ink-muted bg-surface-2'}`}>
                <Icon size={16} />
            </div>

            <div>
                <div className="text-sm font-semibold text-ink">{label}</div>
                <div className="text-xs text-ink-muted mt-0.5">
                    {value === 'light' ? 'Soft, airy, sage tones' : 'Calm, low-glare night'}
                </div>
            </div>

            {active && (
                <span className="absolute top-3 right-3 size-5 rounded-full bg-accent-strong text-white flex items-center justify-center">
                    <Check size={12} />
                </span>
            )}
        </button>
    )
}

function AppearanceSection(){
    const { theme, setTheme } = useTheme()

    return (
        <Card padding='lg' className='max-w-2xl'>
            <CardHeader>
                <div>
                    <CardTitle className={'text-base'}>Appearance</CardTitle>
                    <CardDescription className={'mt-1'}>
                        Pick a theme. Your choice is remembered on this device.
                    </CardDescription>
                </div>
            </CardHeader>

            <div className="flex gap-3">
                <ThemeOption 
                    value={'light'}
                    label={'Light'}
                    icon={Sun}
                    current={theme}
                    onSelect={setTheme}
                />

                <ThemeOption 
                    value={'dark'}
                    label={'Dark'}
                    icon={Moon}
                    current={theme}
                    onSelect={setTheme}
                />
            </div>
        </Card>
    )
}

function PasswordSection(){
    const toast = useToast()
    const [ currentPassword, setCurrent ] = useState('')
    const [ newPassword, setNext ] = useState('')
    const [ confirm, setConfirm ] = useState('')
    const [ saving, setSaving ] = useState(false)

    const newTooShort = newPassword.length > 0 && newPassword.length < 8
    const mismatch = confirm.length > 0 && confirm !== newPassword
    const canSubmit = currentPassword.length > 0 && newPassword.length >=8 && confirm === newPassword && !saving

    async function onSubmit(e){
        e.preventDefault()
        if(!canSubmit) return 
        setSaving(true)
        try {
            await authApi.changePasword({ currentPassword, newPassword })
            toast.success('Password changed')
            setCurrent('')
            setNext('')
            setConfirm('')
        } catch (err) {
            toast.error("Couldn't change password ", err?.message)
        } finally {
            setSaving(false)
        }
    }

    return (
        <Card padding='lg' className='max-w-2xl'>
            <CardHeader>
                <div>
                    <CardTitle className={'text-base'}>Password</CardTitle>
                    <CardDescription className={'mt-1'}>
                        Use at least 8 characters. Mix letter, numbers, and a symbol for a stronger password.
                    </CardDescription>
                </div>
            </CardHeader>

            <form onSubmit={onSubmit} className="space-y-4">
                <div>
                    <FieldLabel>Current password</FieldLabel>
                    <Input 
                        type='password'
                        value={currentPassword}
                        onChange={(e)=>setCurrent(e.target.value)}
                        autoComplete = 'current-password'
                        placeholder='********'
                    />
                </div>

                <div>
                    <FieldLabel>New password</FieldLabel>
                    <Input 
                        type='password'
                        value={newPassword}
                        onChange={(e)=>setNext(e.target.value)}
                        autoComplete='new-password'
                        placeholder='********'
                    />

                    {newTooShort && (
                        <p className="text-xs text-danger mt-1.5">
                            Needs to be at least 8 characters.
                        </p>
                    )}
                </div>

                <div>
                    <FieldLabel>Confirm new password</FieldLabel>
                    <Input 
                        type='password'
                        value={confirm}
                        onChange={(e)=>setConfirm(e.target.value)}
                        autoComplete='new-password'
                        placeholder='********'
                    />
                    {mismatch && (
                        <p className="text-xs text-danger mt-1.5">
                            Passwords don&aps;t match.
                        </p>
                    )}
                </div>

                <div className="flex justify-end pt-2">
                    <Button type='submit' disabled={!canSubmit}>
                        {saving ? 'Updating...' : 'Update password'}
                    </Button>
                </div>
            </form>
        </Card>
    )
}


export function Settings(){

    const [ tab, setTab ] = useState('profile')

    return (
        <div className="space-y-6">
            <PageHeader 
                title={'Settings'}
                description={'Mange your account, look & feel, and password.'}
            />

            <Tabs value={tab} onValueChange={setTab}>
                <TabsList>
                    <TabsTrigger value={'profile'}>Profile</TabsTrigger>
                    <TabsTrigger value={'appearance'}>Appearance</TabsTrigger>
                    <TabsTrigger value={'password'}>Password</TabsTrigger>
                </TabsList>

                <div className="mt-6">
                    <TabsContent value={'profile'}>
                        <ProfileSection />
                    </TabsContent>

                    <TabsContent value={'appearance'}>
                        <AppearanceSection />
                    </TabsContent>

                    <TabsContent value={'password'}>
                        <PasswordSection />
                    </TabsContent>
                
                </div>
            </Tabs>
        </div>
    )
}