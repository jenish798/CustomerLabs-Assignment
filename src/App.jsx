import { useState } from 'react'
import SegmentModal from './components/segmentModal'
import SuccessToast from './components/successToast'
import './App.css'

function App() {

  const [showPopup, setShowPopup] = useState(false);
  const [success, setSuccess] = useState(false);
return(
  <div className='flex items-center justify-center min-h-screen'>
<button className="text-center bg-gray-200 px-4 py-2 rounded-lg hover:bg-gray-300"
onClick={()=> setShowPopup(true)}>
  Save Segment
</button>

{showPopup && (
  <SegmentModal
  onClose={()=> setShowPopup(false)}
  onSuccess={()=> {
    setShowPopup(false);
    setSuccess(true);
    setTimeout(()=>setSuccess(false), 3000);
  }}
  />
)}

{success && <SuccessToast message="Segment data sent successfully!"/>}
  </div>
)
}

export default App
