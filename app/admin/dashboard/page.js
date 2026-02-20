'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useApp } from '@/app/context/AppContext'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { LogOut, Plus, Pencil, Trash2, FileText } from 'lucide-react'

export default function AdminDashboard() {
  const router = useRouter()
  const { currentUser, assignments, logout, addAssignment, updateAssignment, deleteAssignment } = useApp()
  const [isAddOpen, setIsAddOpen] = useState(false)
  const [editingAssignment, setEditingAssignment] = useState(null)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    subject: '',
    creditPrice: '',
    fileUrl: ''
  })

  useEffect(() => {
    if (!currentUser || currentUser.role !== 'admin') {
      router.push('/admin/login')
    }
  }, [currentUser, router])

  const handleLogout = () => {
    logout()
    router.push('/')
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleFileChange = (e) => {
    const file = e.target.files?.[0]
    if (file) {
      setFormData(prev => ({ ...prev, fileUrl: file.name }))
    }
  }

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      subject: '',
      creditPrice: '',
      fileUrl: ''
    })
    setEditingAssignment(null)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (editingAssignment) {
      updateAssignment(editingAssignment.id, {
        ...formData,
        creditPrice: parseInt(formData.creditPrice)
      })
    } else {
      addAssignment({
        ...formData,
        creditPrice: parseInt(formData.creditPrice)
      })
    }
    setIsAddOpen(false)
    resetForm()
  }

  const handleEdit = (assignment) => {
    setEditingAssignment(assignment)
    setFormData({
      title: assignment.title,
      description: assignment.description,
      subject: assignment.subject,
      creditPrice: assignment.creditPrice.toString(),
      fileUrl: assignment.fileUrl
    })
    setIsAddOpen(true)
  }

  const handleDelete = (id) => {
    if (confirm('Are you sure you want to delete this assignment?')) {
      deleteAssignment(id)
    }
  }

  if (!currentUser || currentUser.role !== 'admin') {
    return null
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
            <p className="text-sm text-gray-500">Welcome, {currentUser.email}</p>
          </div>
          <Button variant="outline" onClick={handleLogout}>
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-xl">Assignment Management</CardTitle>
                <CardDescription>Create, edit, and delete assignments</CardDescription>
              </div>
              <Dialog open={isAddOpen} onOpenChange={(open) => {
                setIsAddOpen(open)
                if (!open) resetForm()
              }}>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="w-4 h-4 mr-2" />
                    Add Assignment
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>
                      {editingAssignment ? 'Edit Assignment' : 'Add New Assignment'}
                    </DialogTitle>
                    <DialogDescription>
                      Fill in the details below
                    </DialogDescription>
                  </DialogHeader>
                  <form onSubmit={handleSubmit}>
                    <div className="space-y-4 py-4">
                      <div className="space-y-2">
                        <Label htmlFor="title">Title *</Label>
                        <Input
                          id="title"
                          name="title"
                          value={formData.title}
                          onChange={handleInputChange}
                          placeholder="Assignment title"
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="description">Description *</Label>
                        <Textarea
                          id="description"
                          name="description"
                          value={formData.description}
                          onChange={handleInputChange}
                          placeholder="Assignment description"
                          rows={3}
                          required
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="subject">Subject *</Label>
                          <Input
                            id="subject"
                            name="subject"
                            value={formData.subject}
                            onChange={handleInputChange}
                            placeholder="e.g., Mathematics"
                            required
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="creditPrice">Credit Price *</Label>
                          <Input
                            id="creditPrice"
                            name="creditPrice"
                            type="number"
                            min="1"
                            value={formData.creditPrice}
                            onChange={handleInputChange}
                            placeholder="10"
                            required
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="file">File Upload (UI Only)</Label>
                        <Input
                          id="file"
                          type="file"
                          onChange={handleFileChange}
                          accept=".pdf,.doc,.docx"
                        />
                        {formData.fileUrl && (
                          <p className="text-sm text-gray-500">Current file: {formData.fileUrl}</p>
                        )}
                      </div>
                    </div>
                    <DialogFooter>
                      <Button type="button" variant="outline" onClick={() => {
                        setIsAddOpen(false)
                        resetForm()
                      }}>
                        Cancel
                      </Button>
                      <Button type="submit">
                        {editingAssignment ? 'Update' : 'Create'} Assignment
                      </Button>
                    </DialogFooter>
                  </form>
                </DialogContent>
              </Dialog>
            </div>
          </CardHeader>
          <CardContent>
            {assignments.length === 0 ? (
              <div className="text-center py-12">
                <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">No assignments yet. Create your first one!</p>
              </div>
            ) : (
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Title</TableHead>
                      <TableHead>Subject</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Credits</TableHead>
                      <TableHead>File</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {assignments.map((assignment) => (
                      <TableRow key={assignment.id}>
                        <TableCell className="font-medium">{assignment.title}</TableCell>
                        <TableCell>{assignment.subject}</TableCell>
                        <TableCell className="max-w-xs truncate">{assignment.description}</TableCell>
                        <TableCell>{assignment.creditPrice}</TableCell>
                        <TableCell className="text-sm text-gray-500">{assignment.fileUrl}</TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleEdit(assignment)}
                            >
                              <Pencil className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="destructive"
                              size="sm"
                              onClick={() => handleDelete(assignment.id)}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
