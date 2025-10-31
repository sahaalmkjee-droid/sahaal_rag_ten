
import React, { useState, useRef } from 'react';
import './App.css';

function App() {

  // --- STATE AND REFS FOR PDF UPLOAD LOGIC ---
  const [uploadedPdfs, setUploadedPdfs] = useState([]);
  const pdfInputRef = useRef(null);

  // Handles file selection and accumulation for PDFs
  const handlePdfFileChange = (event) => {
    const newFiles = Array.from(event.target.files);
    
    if (newFiles.length > 0) {
      // Append new PDF files to the existing list
      setUploadedPdfs(prevFiles => [
        ...prevFiles, 
        ...newFiles.filter(file => file.type === 'application/pdf') 
      ]);
    }
    
   // Crucial: Reset the input value to allow the same file to be selected again
    event.target.value = null; 
  };

  // Triggers the hidden PDF file input
  const handlePdfButtonClick = () => {
    pdfInputRef.current.click();
  };
  // ------------------------------------------

  // --- EXISTING LOGIC FOR EXCEL BUTTON (using direct ID, kept for consistency) ---
  const excelButtonClick = () => {
    document.getElementById('file-input').click();
  };
  // -------------------------------------------------------------------------------

  return (

    <div className="App">
       
      <header className="App-header">

         <div className="centered-white-box">
           <h2>  Upload PDF </h2>
           
           <button


           className="upload-pdf-button" // New class for PDF button styling
           onClick={handlePdfButtonClick}


            >

              <h2>Upload PDF</h2>

            </button>

            {/* Hidden Input for PDF Upload */}
            <input 
              type="file" 
              ref={pdfInputRef} // Using React Ref to link to the button
              onChange={handlePdfFileChange}
              accept="application/pdf" 
              multiple 
              style={{ display: 'none' }}
            />

            {/* Display list of uploaded PDFs (Optional) */}
            {uploadedPdfs.length > 0 && (
                <div className="uploaded-files-list">
                    <h2> Uploaded PDFs : {uploadedPdfs.length}</h2>
                    {/* You can display file names here if needed */}
                </div>
               
               









               
            )}
        </div>
        
     

        <div className="centered-white-box1">
          <button 
             className="upload-button"
             onClick={() => document.getElementById('file-input').click()}
          >
           Upload Excel 
          </button>
    
      
          <input 
             type="file" 
             id="file-input" 
             accept=".xlsx, .xls" 
             multiple 
             style={{ display: 'none' }}
          />
      
        </div>
        {uploadedPdfs.length > 0 && (
        <div className="display-uploaded-pdfs">

          <ul className="file-name-list">
            
              <>
                <h6>Uploaded PDF Files:</h6>
                {uploadedPdfs.map((file, index) => (
                  <li key={index}>
                    {file.name}
                    <span style={{ fontSize: '12px', color: '#666', marginLeft: '10px' }}>
                      ({(file.size / 1024).toFixed(1)} KB)
                    </span>
                  </li>
                ))}
              </>
            
          </ul>
        </div>
        )}
 




      </header>
    </div>
  );
}

export default App;



 /*  http://localhost:3000  */
