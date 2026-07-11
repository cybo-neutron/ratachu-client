import * as React from 'react'
import { createFileRoute, Link, useNavigate } from '@tanstack/react-router'
import { useForm } from 'react-hook-form'
import { useAuthStore } from '@/hooks/useAuthStore'
import { accountService } from '@/services/account.service'
import { useAccountStore } from '@/hooks/useAccountStore'
import { toast } from 'sonner'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { Zap, Loader2, User, Mail, KeyRound, Image } from 'lucide-react'

export const Route = createFileRoute('/auth/register')({
  component: RegisterComponent,
})

function RegisterComponent() {
  const navigate = useNavigate()
  const { register: registerUser, login, isLoading } = useAuthStore()

  interface RegisterFormValues {
    firstName?: string;
    lastName?: string;
    email?: string;
    password?: string;
    avatarUrl?: string;
    [key: string]: unknown;
  }

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      password: '',
      avatarUrl: '',
    },
  })

  const onSubmit = async (data: RegisterFormValues) => {
    try {
      // 1. Call register API
      await registerUser(data)
      toast.success('Registration successful!')

      // 2. Perform auto-login for seamless UX
      toast.loading('Logging in...', { id: 'auto-login' })
      await login({ email: data.email, password: data.password })
      toast.dismiss('auto-login')
      
      toast.success('Successfully logged in!')
      
      const accounts = await accountService.getUserAccounts()
      if (accounts && accounts.length > 0) {
        useAccountStore.getState().setCurrentAccount(accounts[0])
        navigate({ to: '/app' })
      } else {
        navigate({ to: '/auth/create-account' })
      }
    } catch (err: unknown) {
      toast.dismiss('auto-login')
      const message = err instanceof Error ? err.message : 'Registration failed'
      toast.error(message)
    }
  }

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-linear-to-br from-primary/10 via-background to-secondary/15 px-4 py-12 sm:px-6 lg:px-8">
      {/* Background glow effects */}
      <div className="absolute top-1/4 left-1/4 -z-10 h-72 w-72 rounded-full bg-amber-500/10 blur-3xl animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 -z-10 h-80 w-80 rounded-full bg-primary/10 blur-3xl"></div>

      <div className="w-full max-w-lg space-y-8">
        <div className="flex flex-col items-center text-center">
          <Link to="/" className="group flex items-center gap-2 mb-4">
            <div className="relative flex items-center justify-center p-2.5 bg-amber-500/10 border border-amber-500/30 rounded-xl group-hover:border-amber-500/60 group-hover:bg-amber-500/20 transition-all duration-300 shadow-md shadow-amber-500/5">
              <Zap className="size-6 text-amber-500 group-hover:scale-110 transition-transform duration-300 fill-amber-500/25" />
            </div>
            <span className="font-sans font-black text-2xl tracking-wider text-foreground group-hover:text-amber-500 transition-colors duration-300">
              RATACHU
            </span>
          </Link>
          <h2 className="text-xl font-bold tracking-tight text-foreground uppercase">
            Create an Account
          </h2>
          <p className="mt-1 text-xs text-muted-foreground uppercase tracking-widest font-semibold">
            Get started to build your knowledge network
          </p>
        </div>

        <Card className="border border-border/60 bg-card/40 backdrop-blur-xl shadow-2xl rounded-2xl overflow-hidden">
          <form onSubmit={handleSubmit(onSubmit)}>
            <CardHeader className="space-y-1">
              <CardTitle className="text-lg font-bold tracking-wide uppercase">Register</CardTitle>
              <CardDescription className="text-[11px] uppercase tracking-wider text-muted-foreground/80">
                Fill out details to sign up
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="firstName" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground/90">
                    First Name
                  </Label>
                  <div className="relative flex items-center">
                    <span className="absolute left-3 text-muted-foreground/60">
                      <User className="size-4" />
                    </span>
                    <Input
                      id="firstName"
                      type="text"
                      placeholder="Ash"
                      className="pl-9 h-10 border-input bg-background/50 hover:bg-background/80 focus-visible:bg-background transition-colors focus-visible:border-primary/50 focus-visible:ring-1 focus-visible:ring-primary/20"
                      {...register('firstName', {
                        required: 'First name is required',
                      })}
                    />
                  </div>
                  {errors.firstName && (
                    <p className="text-[10px] text-destructive font-medium uppercase tracking-wider">
                      {errors.firstName.message as string}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="lastName" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground/90">
                    Last Name
                  </Label>
                  <div className="relative flex items-center">
                    <span className="absolute left-3 text-muted-foreground/60">
                      <User className="size-4" />
                    </span>
                    <Input
                      id="lastName"
                      type="text"
                      placeholder="Ketchum"
                      className="pl-9 h-10 border-input bg-background/50 hover:bg-background/80 focus-visible:bg-background transition-colors focus-visible:border-primary/50 focus-visible:ring-1 focus-visible:ring-primary/20"
                      {...register('lastName', {
                        required: 'Last name is required',
                      })}
                    />
                  </div>
                  {errors.lastName && (
                    <p className="text-[10px] text-destructive font-medium uppercase tracking-wider">
                      {errors.lastName.message as string}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="email" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground/90">
                  Email Address
                </Label>
                <div className="relative flex items-center">
                  <span className="absolute left-3 text-muted-foreground/60">
                    <Mail className="size-4" />
                  </span>
                  <Input
                    id="email"
                    type="email"
                    placeholder="ash@ratachu.io"
                    className="pl-9 h-10 border-input bg-background/50 hover:bg-background/80 focus-visible:bg-background transition-colors focus-visible:border-primary/50 focus-visible:ring-1 focus-visible:ring-primary/20"
                    {...register('email', {
                      required: 'Email is required',
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: 'Invalid email address',
                      },
                    })}
                  />
                </div>
                {errors.email && (
                  <p className="text-[10px] text-destructive font-medium uppercase tracking-wider">
                    {errors.email.message as string}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="password" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground/90">
                  Password
                </Label>
                <div className="relative flex items-center">
                  <span className="absolute left-3 text-muted-foreground/60">
                    <KeyRound className="size-4" />
                  </span>
                  <Input
                    id="password"
                    type="password"
                    placeholder="••••••••"
                    className="pl-9 h-10 border-input bg-background/50 hover:bg-background/80 focus-visible:bg-background transition-colors focus-visible:border-primary/50 focus-visible:ring-1 focus-visible:ring-primary/20"
                    {...register('password', {
                      required: 'Password is required',
                      minLength: {
                        value: 6,
                        message: 'Password must be at least 6 characters',
                      },
                    })}
                  />
                </div>
                {errors.password && (
                  <p className="text-[10px] text-destructive font-medium uppercase tracking-wider">
                    {errors.password.message as string}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="avatarUrl" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground/90 flex justify-between">
                  <span>Avatar URL</span>
                  <span className="text-[10px] text-muted-foreground lowercase font-normal">(optional)</span>
                </Label>
                <div className="relative flex items-center">
                  <span className="absolute left-3 text-muted-foreground/60">
                    <Image className="size-4" />
                  </span>
                  <Input
                    id="avatarUrl"
                    type="text"
                    placeholder="https://example.com/avatar.jpg"
                    className="pl-9 h-10 border-input bg-background/50 hover:bg-background/80 focus-visible:bg-background transition-colors focus-visible:border-primary/50 focus-visible:ring-1 focus-visible:ring-primary/20"
                    {...register('avatarUrl', {
                      validate: (value) => {
                        if (!value) return true;
                        try {
                          new URL(value);
                          return true;
                        } catch {
                          return 'Must be a valid URL';
                        }
                      },
                    })}
                  />
                </div>
                {errors.avatarUrl && (
                  <p className="text-[10px] text-destructive font-medium uppercase tracking-wider">
                    {errors.avatarUrl.message as string}
                  </p>
                )}
              </div>
            </CardContent>

            <CardFooter className="flex flex-col space-y-4">
              <Button
                type="submit"
                disabled={isLoading}
                className="w-full h-10 font-bold uppercase tracking-wider text-xs bg-primary hover:bg-primary/95 text-primary-foreground shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Registering...
                  </>
                ) : (
                  'Register'
                )}
              </Button>

              <div className="text-center text-xs">
                <span className="text-muted-foreground font-medium">Already have an account? </span>
                <Link
                  to="/auth/login"
                  className="font-bold text-primary hover:underline underline-offset-4 tracking-wide uppercase transition-colors"
                >
                  Sign In
                </Link>
              </div>
            </CardFooter>
          </form>
        </Card>
      </div>
    </div>
  )
}
