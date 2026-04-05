import { useAuth } from '@/hooks/use-auth'
import { Button } from '@/components/ui/button'
import { LogOut, User } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import pb from '@/lib/pocketbase/client'

export function UserMenu() {
  const { user, signOut } = useAuth()

  if (!user) return null

  const avatarUrl = user.avatar ? pb.files.getURL(user, user.avatar) : ''
  const fallbackInitial = user.name ? (
    user.name.charAt(0).toUpperCase()
  ) : (
    <User className="h-4 w-4" />
  )

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="relative h-9 w-9 rounded-full ml-2 border">
          <Avatar className="h-9 w-9">
            <AvatarImage src={avatarUrl} alt={user.name || 'User'} />
            <AvatarFallback className="bg-primary/10 text-primary font-medium">
              {fallbackInitial}
            </AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="end" forceMount>
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium leading-none">{user.name || user.email}</p>
            {user.professional_type && user.registration_number && (
              <p className="text-xs leading-none text-muted-foreground mt-1">
                {user.professional_type}: {user.registration_number}
              </p>
            )}
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onClick={signOut}
          className="text-destructive focus:text-destructive focus:bg-destructive/10 cursor-pointer"
        >
          <LogOut className="mr-2 h-4 w-4" />
          <span>Sair</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
