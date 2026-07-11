import * as React from 'react'
import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useForm } from 'react-hook-form'
import { useAuthStore } from '@/hooks/useAuthStore'
import { accountService } from '@/services/account.service'
import { useAccountStore } from '@/hooks/useAccountStore'
import { toast } from 'sonner'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { Zap, Loader2 } from 'lucide-react'

export const Route = createFileRoute('/auth/create-account')({
  component: CreateAccountComponent,
})

function CreateAccountComponent() {
  const navigate = useNavigate()
  const { isAuthenticated, isLoading: isAuthLoading } = useAuthStore()
  const [isVerifying, setIsVerifying] = React.useState(true)
  const [isCreating, setIsCreating] = React.useState(false)

  interface CreateAccountFormValues {
    name: string;
  }

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateAccountFormValues>({
    defaultValues: {
      name: '',
    },
  })

  React.useEffect(() => {
    if (!isAuthLoading) {
      if (!isAuthenticated) {
        navigate({ to: '/auth/login' })
      } else {
        // Verify if user already has an account
        accountService.getUserAccounts()
          .then((accounts) => {
            if (accounts.length > 0) {
              navigate({ to: '/app' })
            } else {
              setIsVerifying(false)
            }
          })
          .catch(() => {
            setIsVerifying(false)
          })
      }
    }
  }, [isAuthLoading, isAuthenticated, navigate])

  const onSubmit = async (data: CreateAccountFormValues) => {
    setIsCreating(true)
    try {
      const newAccount = await accountService.createAccount({ name: data.name })
      toast.success('Account created successfully!')
      
      const joinedAccount = {
        id: newAccount.id,
        name: newAccount.name,
        isActive: newAccount.isActive,
        role: 'admin' as const,
      }
      useAccountStore.getState().setCurrentAccount(joinedAccount)
      navigate({ to: '/app' })
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to create account'
      toast.error(message)
    } finally {
      setIsCreating(false)
    }
  }

  if (isAuthLoading || isVerifying) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-background text-foreground">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-linear-to-br from-primary/10 via-background to-secondary/15 px-4 py-12 sm:px-6 lg:px-8">
      {/* Background glow effects */}
      <div className="absolute top-1/4 left-1/4 -z-10 h-72 w-72 rounded-full bg-amber-500/10 blur-3xl animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 -z-10 h-80 w-80 rounded-full bg-primary/10 blur-3xl"></div>

      <div className="w-full max-w-md space-y-8">
        <div className="flex flex-col items-center text-center">
          <div className="group flex items-center gap-2 mb-4">
            <div className="relative flex items-center justify-center p-2.5 bg-amber-500/10 border border-amber-500/30 rounded-xl shadow-md shadow-amber-500/5">
              <Zap className="size-6 text-amber-500 fill-amber-500/25 animate-pulse" />
            </div>
            <span className="font-sans font-black text-2xl tracking-wider text-foreground">
              RATACHU
            </span>
          </div>
          <h2 className="text-xl font-bold tracking-tight text-foreground uppercase">
            Create Account
          </h2>
          <p className="mt-1 text-xs text-muted-foreground uppercase tracking-widest font-semibold">
            Set up an account to begin managing your knowledge bases
          </p>
        </div>

        <Card className="border border-border/60 bg-card/40 backdrop-blur-xl shadow-2xl rounded-2xl overflow-hidden">
          <form onSubmit={handleSubmit(onSubmit)}>
            <CardHeader className="space-y-1">
              <CardTitle className="text-lg font-bold tracking-wide uppercase">New Account</CardTitle>
              <CardDescription className="text-[11px] uppercase tracking-wider text-muted-foreground/80">
                Enter your company or personal account name
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="name" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground/90">
                  Account Name
                </Label>
                <div className="relative flex items-center">
                  <Input
                    id="name"
                    type="text"
                    placeholder="e.g., Acme Corp or Personal Account"
                    {...register('name', {
                      required: 'Account name is required',
                      minLength: {
                        value: 2,
                        message: 'Account name must be at least 2 characters',
                      },
                    })}
                  />
                </div>
                {errors.name && (
                  <p className="text-[10px] text-destructive font-medium uppercase tracking-wider">
                    {errors.name.message as string}
                  </p>
                )}
              </div>
            </CardContent>

            <CardFooter className="flex flex-col space-y-4">
              <Button
                type="submit"
                disabled={isCreating}
                className="w-full h-10 font-bold uppercase tracking-wider text-xs bg-primary hover:bg-primary/95 text-primary-foreground shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer"
              >
                {isCreating ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Creating Account...
                  </>
                ) : (
                  'Create Account'
                )}
              </Button>
            </CardFooter>
          </form>
        </Card>
      </div>
    </div>
  )
}
