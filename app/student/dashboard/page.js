'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useApp } from '@/app/context/AppContext'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { LogOut, Lock, Unlock, Coins, Upload, CreditCard } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export default function StudentDashboard() {
  const router = useRouter()
  const { currentUser, assignments, logout, unlockWithCredits, unlockWithDocuments } = useApp()
  const [selectedAssignment, setSelectedAssignment] = useState(null)
  const [unlockMethod, setUnlockMethod] = useState(null)
  const [uploadedFiles, setUploadedFiles] = useState([])
  const [isUnlockOpen, setIsUnlockOpen] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    if (!currentUser || currentUser.role !== 'student') {
      router.push('/student/login')
    }
  }, [currentUser, router])

  const handleLogout = () => {
    logout()
    router.push('/')
  }

  const isAssignmentUnlocked = (assignmentId) => {
    return currentUser?.unlockedAssignments?.includes(assignmentId)
  }

  const handleUnlockClick = (assignment) => {
    setSelectedAssignment(assignment)
    setUnlockMethod(null)
    setUploadedFiles([])
    setError('')
    setSuccess('')
    setIsUnlockOpen(true)
  }

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files || [])
    const newFiles = [...uploadedFiles, ...files].slice(0, 3)
    setUploadedFiles(newFiles)
  }

  const handleUnlockWithCredits = () => {
    if (!selectedAssignment) return
    
    const result = unlockWithCredits(selectedAssignment.id)
    if (result.success) {
      setSuccess('Assignment unlocked successfully!')
      setTimeout(() => {
        setIsUnlockOpen(false)
        setSuccess('')
      }, 1500)
    } else {
      setError(result.message)
    }
  }

  const handleUnlockWithDocuments = () => {
    if (!selectedAssignment) return
    
    if (uploadedFiles.length < 3) {
      setError('Please upload 3 documents to unlock')
      return
    }

    const result = unlockWithDocuments(selectedAssignment.id)
    if (result.success) {
      setSuccess('Assignment unlocked successfully!')
      setTimeout(() => {
        setIsUnlockOpen(false)
        setSuccess('')
      }, 1500)
    } else {
      setError(result.message)
    }
  }

  if (!currentUser || currentUser.role !== 'student') {
    return null
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Student Dashboard</h1>
              <p className="text-sm text-gray-500">Welcome, {currentUser.name}</p>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/student/payment">
                <Button variant="outline">
                  <Coins className="w-4 h-4 mr-2" />
                  Buy Credits
                </Button>
              </Link>
              <div className="flex items-center gap-2 px-4 py-2 bg-yellow-50 border border-yellow-200 rounded-lg">
                <Coins className="w-5 h-5 text-yellow-600" />
                <span className="font-semibold text-yellow-900">{currentUser.credits} Credits</span>
              </div>
              <Button variant="outline" onClick={handleLogout}>
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Available Assignments</h2>
          <p className="text-gray-600">Unlock assignments to access their content</p>
        </div>

        {assignments.length === 0 ? (
          <Card>
            <CardContent className="text-center py-12">
              <p className="text-gray-500">No assignments available at the moment</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {assignments.map((assignment) => {
              const isUnlocked = isAssignmentUnlocked(assignment.id)
              return (
                <Card key={assignment.id} className={`relative ${isUnlocked ? 'border-green-500' : 'border-gray-200'}`}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="text-lg mb-2">{assignment.title}</CardTitle>
                        <Badge variant="secondary" className="mb-2">{assignment.subject}</Badge>
                      </div>
                      {isUnlocked ? (
                        <Unlock className="w-5 h-5 text-green-500" />
                      ) : (
                        <Lock className="w-5 h-5 text-gray-400" />
                      )}
                    </div>
                    <CardDescription className="line-clamp-2">
                      {assignment.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Credit Price:</span>
                        <span className="font-semibold flex items-center">
                          <Coins className="w-4 h-4 mr-1 text-yellow-600" />
                          {assignment.creditPrice}
                        </span>
                      </div>
                      
                      {isUnlocked ? (
                        <div className="space-y-2">
                          <Badge variant="default" className="w-full justify-center py-2 bg-green-500">
                            Unlocked
                          </Badge>
                          <Button variant="outline" className="w-full">
                            Download Assignment
                          </Button>
                        </div>
                      ) : (
                        <Button 
                          className="w-full" 
                          onClick={() => handleUnlockClick(assignment)}
                        >
                          Unlock Assignment
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        )}

        {/* Unlock Dialog */}
        <Dialog open={isUnlockOpen} onOpenChange={setIsUnlockOpen}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Unlock Assignment</DialogTitle>
              <DialogDescription>
                Choose how you want to unlock: {selectedAssignment?.title}
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4 py-4">
              {error && (
                <Alert variant="destructive">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              {success && (
                <Alert className="bg-green-50 border-green-200">
                  <AlertDescription className="text-green-800">{success}</AlertDescription>
                </Alert>
              )}

              {!unlockMethod ? (
                <div className="space-y-3">
                  <Button
                    variant="outline"
                    className="w-full h-auto py-4 flex flex-col items-center"
                    onClick={() => setUnlockMethod('credits')}
                  >
                    <Coins className="w-8 h-8 mb-2 text-yellow-600" />
                    <span className="font-semibold">Use Credits</span>
                    <span className="text-sm text-gray-500">Cost: {selectedAssignment?.creditPrice} credits</span>
                  </Button>

                  <Button
                    variant="outline"
                    className="w-full h-auto py-4 flex flex-col items-center"
                    onClick={() => setUnlockMethod('documents')}
                  >
                    <Upload className="w-8 h-8 mb-2 text-blue-600" />
                    <span className="font-semibold">Upload Documents</span>
                    <span className="text-sm text-gray-500">Upload 3 documents to unlock</span>
                  </Button>
                </div>
              ) : unlockMethod === 'credits' ? (
                <div className="space-y-4">
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-600">Your Credits:</span>
                      <span className="font-semibold">{currentUser.credits}</span>
                    </div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-600">Required:</span>
                      <span className="font-semibold">{selectedAssignment?.creditPrice}</span>
                    </div>
                    <div className="border-t pt-2 mt-2 flex justify-between items-center">
                      <span className="font-semibold">After Unlock:</span>
                      <span className="font-semibold">{currentUser.credits - (selectedAssignment?.creditPrice || 0)}</span>
                    </div>
                  </div>

                  {currentUser.credits < (selectedAssignment?.creditPrice || 0) && (
                    <Alert>
                      <AlertDescription>
                        Insufficient credits. Please buy more credits.
                      </AlertDescription>
                    </Alert>
                  )}

                  <DialogFooter className="flex gap-2">
                    <Button variant="outline" onClick={() => setUnlockMethod(null)}>
                      Back
                    </Button>
                    <Button 
                      onClick={handleUnlockWithCredits}
                      disabled={currentUser.credits < (selectedAssignment?.creditPrice || 0)}
                    >
                      Unlock with Credits
                    </Button>
                  </DialogFooter>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>Upload 3 Documents (PDF/DOC)</Label>
                    <Input
                      type="file"
                      accept=".pdf,.doc,.docx"
                      multiple
                      onChange={handleFileUpload}
                      disabled={uploadedFiles.length >= 3}
                    />
                    <p className="text-sm text-gray-500">
                      Uploaded: {uploadedFiles.length} / 3 documents
                    </p>
                  </div>

                  {uploadedFiles.length > 0 && (
                    <div className="space-y-2">
                      <Label className="text-sm font-semibold">Uploaded Files:</Label>
                      <ul className="space-y-1">
                        {uploadedFiles.map((file, index) => (
                          <li key={index} className="text-sm text-gray-600 flex items-center">
                            <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                            {file.name}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <DialogFooter className="flex gap-2">
                    <Button variant="outline" onClick={() => {
                      setUnlockMethod(null)
                      setUploadedFiles([])
                    }}>
                      Back
                    </Button>
                    <Button 
                      onClick={handleUnlockWithDocuments}
                      disabled={uploadedFiles.length < 3}
                    >
                      Unlock with Documents
                    </Button>
                  </DialogFooter>
                </div>
              )}
            </div>
          </DialogContent>
        </Dialog>
      </main>
    </div>
  )
}
