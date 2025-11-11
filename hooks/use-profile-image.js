"use client"

import { useState } from 'react'
import { useSession } from "next-auth/react"
import { create } from 'zustand'

// Create a Zustand store for global profile image state
const useProfileImageStore = create((set) => ({
  globalProfileImage: null,
  setGlobalProfileImage: (image) => set({ globalProfileImage: image }),
}))

export function useProfileImage() {
  const { data: session } = useSession()
  const { globalProfileImage, setGlobalProfileImage } = useProfileImageStore()
  const [profileImage, setProfileImageState] = useState(globalProfileImage)
  
  // Set profile image both locally and globally
  const setProfileImage = (image) => {
    setGlobalProfileImage(image)
    setProfileImageState(image)
    console.log("Profile image set")
  }
  
  // Remove profile image both locally and globally
  const removeProfileImage = () => {
    setGlobalProfileImage(null)
    setProfileImageState(null)
    console.log("Profile image removed")
  }
  
  // Use Google profile image as fallback
  const displayImage = profileImage || session?.user?.image || null
  
  return {
    profileImage: displayImage,
    setProfileImage,
    removeProfileImage,
    hasCustomImage: !!profileImage
  }
}
