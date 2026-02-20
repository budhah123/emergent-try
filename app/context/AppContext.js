'use client'

import { createContext, useContext, useState, useEffect } from 'react'

const AppContext = createContext()

export const useApp = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within AppProvider')
  }
  return context
}

export const AppProvider = ({ children }) => {
  // Mock initial data
  const [assignments, setAssignments] = useState([
    {
      id: '1',
      title: 'Mathematics Assignment',
      description: 'Complete calculus problems from chapter 5',
      subject: 'Mathematics',
      creditPrice: 10,
      fileUrl: 'math-assignment.pdf'
    },
    {
      id: '2',
      title: 'Physics Lab Report',
      description: 'Write a comprehensive lab report on Newton\'s laws',
      subject: 'Physics',
      creditPrice: 15,
      fileUrl: 'physics-lab.pdf'
    },
    {
      id: '3',
      title: 'English Essay',
      description: 'Write a 1000-word essay on Shakespeare',
      subject: 'English',
      creditPrice: 12,
      fileUrl: 'english-essay.pdf'
    }
  ])

  const [currentUser, setCurrentUser] = useState(null)
  const [students, setStudents] = useState([
    {
      id: 's1',
      email: 'student@test.com',
      password: 'password',
      name: 'John Doe',
      credits: 50,
      unlockedAssignments: ['1']
    }
  ])

  // Admin login (mock)
  const adminLogin = (email, password) => {
    if (email === 'admin@test.com' && password === 'admin') {
      setCurrentUser({ role: 'admin', email })
      return { success: true }
    }
    return { success: false, message: 'Invalid credentials' }
  }

  // Student login (mock)
  const studentLogin = (email, password) => {
    const student = students.find(s => s.email === email && s.password === password)
    if (student) {
      setCurrentUser({ role: 'student', ...student })
      return { success: true }
    }
    return { success: false, message: 'Invalid credentials' }
  }

  // Student registration (mock)
  const studentRegister = (name, email, password) => {
    const exists = students.find(s => s.email === email)
    if (exists) {
      return { success: false, message: 'Email already exists' }
    }
    const newStudent = {
      id: 's' + (students.length + 1),
      name,
      email,
      password,
      credits: 0,
      unlockedAssignments: []
    }
    setStudents([...students, newStudent])
    setCurrentUser({ role: 'student', ...newStudent })
    return { success: true }
  }

  // Logout
  const logout = () => {
    setCurrentUser(null)
  }

  // Assignment CRUD
  const addAssignment = (assignment) => {
    const newAssignment = {
      ...assignment,
      id: Date.now().toString()
    }
    setAssignments([...assignments, newAssignment])
  }

  const updateAssignment = (id, updatedData) => {
    setAssignments(assignments.map(a => a.id === id ? { ...a, ...updatedData } : a))
  }

  const deleteAssignment = (id) => {
    setAssignments(assignments.filter(a => a.id !== id))
  }

  // Unlock assignment with credits
  const unlockWithCredits = (assignmentId) => {
    const assignment = assignments.find(a => a.id === assignmentId)
    if (!assignment) return { success: false, message: 'Assignment not found' }
    
    if (currentUser.credits < assignment.creditPrice) {
      return { success: false, message: 'Insufficient credits' }
    }

    // Update student
    const updatedStudents = students.map(s => {
      if (s.id === currentUser.id) {
        return {
          ...s,
          credits: s.credits - assignment.creditPrice,
          unlockedAssignments: [...s.unlockedAssignments, assignmentId]
        }
      }
      return s
    })
    setStudents(updatedStudents)

    // Update current user
    const updatedUser = updatedStudents.find(s => s.id === currentUser.id)
    setCurrentUser({ role: 'student', ...updatedUser })

    return { success: true }
  }

  // Unlock assignment with documents
  const unlockWithDocuments = (assignmentId) => {
    // Update student
    const updatedStudents = students.map(s => {
      if (s.id === currentUser.id) {
        return {
          ...s,
          unlockedAssignments: [...s.unlockedAssignments, assignmentId]
        }
      }
      return s
    })
    setStudents(updatedStudents)

    // Update current user
    const updatedUser = updatedStudents.find(s => s.id === currentUser.id)
    setCurrentUser({ role: 'student', ...updatedUser })

    return { success: true }
  }

  // Add credits (after payment)
  const addCredits = (amount) => {
    const updatedStudents = students.map(s => {
      if (s.id === currentUser.id) {
        return { ...s, credits: s.credits + amount }
      }
      return s
    })
    setStudents(updatedStudents)

    const updatedUser = updatedStudents.find(s => s.id === currentUser.id)
    setCurrentUser({ role: 'student', ...updatedUser })
  }

  const value = {
    assignments,
    currentUser,
    students,
    adminLogin,
    studentLogin,
    studentRegister,
    logout,
    addAssignment,
    updateAssignment,
    deleteAssignment,
    unlockWithCredits,
    unlockWithDocuments,
    addCredits
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}
