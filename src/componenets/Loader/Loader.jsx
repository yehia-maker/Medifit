import React from 'react'
import FadeLoader from 'react-spinners/esm/FadeLoader'

export default function Loader() {
  return (
    <div className="div flex justify-center items-center h-screen">
    <FadeLoader />
  </div>
  )
}
