import React, { useState, useRef, useEffect } from 'react';
import '../AdminAccount/accountForm.css';
import { config } from '../../../../config';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { readFileAsBase64 } from '../../../../utils/fileHandle'
import { CKEditor } from '@ckeditor/ckeditor5-react';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import { AiOutlineClose } from "react-icons/ai";

function AboutUsAndSEO() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [name, setName] = useState('');
  const [storeState, setStoreState] = useState('');
  const [storeCity, setStoreCity] = useState('');
  const [storeCountry, setStoreCountry] = useState('');
  const [storeContinent, setStoreContinent] = useState('');
  const [copyWrite, setCopyWrite] = useState('');
  const [metaTitle, setMetaTitle] = useState('');
  const [metaDesc, setMetaDesc] = useState('');
  const [keywordInput, setKeywordInput] = useState(''); 
  const [keywords, setKeywords] = useState([]);
  const [isLoading, setIsLoading] = useState(false)
  const fileInputRef = useRef(null);

  useEffect(() => {
    getKeywords();  
  }, []);

  const handleForm = async (event) => {
    event.preventDefault();

    let jsonData;

    try {
      if (file) {
        const fileData = await readFileAsBase64(file);

        jsonData = {
          file: fileData,
          name: name,
          storeState: storeState,
          storeCity: storeCity,
          storeCountry: storeCountry,
          storeContinent: storeContinent,
          copyWrite: copyWrite,
          metaTitle: metaTitle,
          metaDesc: metaDesc,
          keywords: keywords,
        };
      } else {
        jsonData = {
          name: name,
          storeState: storeState,
          storeCity: storeCity,
          storeCountry: storeCountry,
          storeContinent: storeContinent,
          copyWrite: copyWrite,
          metaTitle: metaTitle,
          metaDesc: metaDesc,
          keywords: keywords,
        };
      }

      const response = await fetch(`${config.backEndBaseUrl}api/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(jsonData),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      if (!result.status) {
        toast.error(result.errors[0].msg, {
          position: 'top-center',
        });
      } else {
        toast.success(result.message, {
          position: 'top-center',
        });
        resetForm();
      }

    } catch (error) {
      console.error('Error update data:', error);
    }
  };

  const resetForm = () => {
    setFile(null);
    setPreview(null);
    setName('');
    setStoreState('');
    setStoreCity('');
    setStoreCountry('');
    setStoreContinent('');
    setCopyWrite('');
    setMetaTitle('');
    setMetaDesc('');
    setKeywords([]);
    setKeywordInput(''); 
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    setFile(selectedFile);

    if (selectedFile) {
      const fileReader = new FileReader();
      fileReader.onloadend = () => {
        setPreview(fileReader.result);
      };
      fileReader.readAsDataURL(selectedFile);
    } else {
      setPreview(null);
    }
  };

  // keywords section start-
  const getKeywords = async () => {

    try {
      const response = await fetch(`${config.backEndBaseUrl}api/`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      setKeywords(result.data); 

    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  }

  const addKeyword = async () => {
    setIsLoading(true);
    try {
      let jsonData = {
        keyword: keywordInput,
      }

      let keywordExists = keywords.some(item => item.keyword === keywordInput);

      if (keywordInput === '') {
        toast.error('Please Add Keyword', {
          position: 'top-center',
        });
      } else if (keywordExists) {
        toast.error('Keyword Already Exists', {
          position: 'top-center',
        });
      } else {
        const response = await fetch(`${config.backEndBaseUrl}api/`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(jsonData),
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const result = await response.json();
        if (!result.status) {
          toast.error(result.errors[0].msg, {
            position: 'top-center',
          });
        } else {
          toast.success(result.message, {
            position: 'top-center',
          });
          setKeywordInput(''); 
          getKeywords(); 
        }
      }

    } catch (error) {
      console.error('Error adding data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const removeKeyword = async (uid) => {

    try {
      const response = await fetch(`${config.backEndBaseUrl}api/`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      if (result.status) {
        toast.success(result.message, {
          position: 'top-center',
        });
      }
      getKeywords()

    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };
  // keywords section end/

  return (
    <>
      <ToastContainer />
      <div className="wg-box wg-box-container">
        <form className="form-new-product form-style-1" onSubmit={handleForm}>
          <fieldset className="name">
            <div className="body-title input_label">Name :</div>
            <input className="flex-grow input_field" type="text" placeholder="Enter company name" value={name} onChange={(e) => setName(e.target.value)} />
          </fieldset>
          <fieldset className="name">
            <div className="body-title address-title">Address:</div>
            <div>
              <input className="flex-grow mb-4 addr_inp address-input" type="text" placeholder="City" name="text" tabIndex="0" value={storeCity} onChange={(e) => setStoreCity(e.target.value)} />
              <input className="flex-grow mb-4 addr_inp address-input" type="text" placeholder="State" name="text" tabIndex="0" value={storeState} onChange={(e) => setStoreState(e.target.value)} />
              <input className="flex-grow mb-4 addr_inp address-input" type="text" placeholder="Country" name="text" tabIndex="0" value={storeCountry} onChange={(e) => setStoreCountry(e.target.value)} />
              <input className="flex-grow addr_inp address-input" type="text" placeholder="Continent" name="text" tabIndex="0" value={storeContinent} onChange={(e) => setStoreContinent(e.target.value)} />
            </div>

          </fieldset>
          <fieldset>
            <div className="body-title input_label">Logo :</div>
            <div className="upload-image flex-grow input_field">
              <div className="item up-load">
                <label className="uploadfile" htmlFor="myFile">
                  <span className="icon">
                    <i className="icon-upload-cloud"></i>
                  </span>
                  <span className="body-text">Drop your images here or select <span className="tf-color">click to browse</span></span>
                  <input type="file" id="myFile" onChange={handleFileChange} ref={fileInputRef} />
                  {preview && (
                    <div className="image-preview">
                      <img src={preview} alt="Image_Preview" className='prvImg' />
                    </div>
                  )}
                </label>
              </div>
            </div>
          </fieldset>
          <fieldset className="name pass_input_div">
            <div className="body-title input_label">Copy write :</div>
            <input className="flex-grow input_field pasInput" type="text" placeholder="Enter Company name" value={copyWrite} onChange={(e) => setCopyWrite(e.target.value)} />
          </fieldset>
          <fieldset className="name pass_input_div">
            <div className="body-title input_label">Meta Title:</div>
            <input className="flex-grow input_field pasInput" type="text" placeholder="Enter Meta title" value={metaTitle} onChange={(e) => setMetaTitle(e.target.value)} />
          </fieldset>
          <fieldset className="name pass_input_div">
            <div className="body-title input_label">Meta Description:</div>
            <CKEditor
              editor={ClassicEditor}
              data={metaDesc}
              onChange={(event, editor) => {
                const data = editor.getData();
                setMetaDesc(data);
              }}
              config={{
                placeholder: 'Meta Description..',
                removePlugins: ['MediaEmbed']
              }}
            />
          </fieldset>

          <fieldset className="name">
            <div className="body-title keywords-title">Set Keywords:</div>
            <div className="custom-select-container">
              <div className="keyword-input-container keyword-wrapper">
                <input type="text" placeholder="Enter keywords" value={keywordInput} onChange={(e) => setKeywordInput(e.target.value)} />
                <button type="button" className="add-more-btn btn-success" onClick={addKeyword} disabled={isLoading}>{isLoading ? 'Saving...' : 'Add'}</button>
              </div>
              <div className="selected_categories">
                {keywords.map((keyword, index) => (
                  <div key={index} className='selectedCats'>
                    <span>{keyword.keyword}</span>
                    <AiOutlineClose className='icon' onClick={() => removeKeyword(keyword.uid)} />
                  </div>
                ))}
              </div>
            </div>
          </fieldset>

          <div className="bot from_btn_wrap">
            <button type="submit" className="tf-button w208 h10 from_btn">Submit</button>
          </div>
        </form>
      </div>
    </>
  );
}

export default AboutUsAndSEO;
