'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { GraduationCap, Shield } from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Assignment Access System
          </h1>
          <p className="text-xl text-gray-600">
            Choose your role to continue
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Admin Card */}
          <Card className="hover:shadow-xl transition-shadow cursor-pointer border-2 hover:border-indigo-500">
            <CardHeader className="text-center">
              <div className="mx-auto w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center mb-4">
                <Shield className="w-10 h-10 text-indigo-600" />
              </div>
              <CardTitle className="text-2xl">Admin Portal</CardTitle>
              <CardDescription>Manage assignments and system</CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <Link href="/admin/login">
                <Button className="w-full" size="lg">
                  Login as Admin
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Student Card */}
          <Card className="hover:shadow-xl transition-shadow cursor-pointer border-2 hover:border-green-500">
            <CardHeader className="text-center">
              <div className="mx-auto w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <GraduationCap className="w-10 h-10 text-green-600" />
              </div>
              <CardTitle className="text-2xl">Student Portal</CardTitle>
              <CardDescription>Access and unlock assignments</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Link href="/student/login">
                <Button className="w-full" variant="default" size="lg">
                  Student Login
                </Button>
              </Link>
              <Link href="/student/register">
                <Button className="w-full" variant="outline" size="lg">
                  Student Register
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        <div className="mt-12 text-center text-gray-500 text-sm">
          <p>Demo Credentials:</p>
          <p>Admin: admin@test.com / admin</p>
          <p>Student: student@test.com / password</p>
        </div>
      </div>
    </div>
  )
}
