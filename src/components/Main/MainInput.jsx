import { useState, useRef, useEffect } from 'react'
import { Listbox, ListboxButton, ListboxOption, ListboxOptions } from '@headlessui/react'
import { SelectBoxIcon, SelectBoxIcon2 } from '../../assets/icons';
import { DatePicker } from "zaman";





const MainInput = ({ label, leftIcon, necessary, disable, value, holder, listBox, onChange, max, min,
  listBoxM1, listItems, listBoxHolder, longText, search, error, errorText, date, password, Custom1, defaultVal, ...rest }) => {
  const dateInputRef = useRef(null);
  const handleContainerClick = () => {
    if (date) {
      const input = dateInputRef.current?.querySelector("input");
      if (input) input.focus();
    }
  };
  const fixNumbers = function (str) {
    var
      persianNumbers = [/۰/g, /۱/g, /۲/g, /۳/g, /۴/g, /۵/g, /۶/g, /۷/g, /۸/g, /۹/g],
      arabicNumbers = [/٠/g, /١/g, /٢/g, /٣/g, /٤/g, /٥/g, /٦/g, /٧/g, /٨/g, /٩/g]
    if (typeof str === 'string') {
      for (var i = 0; i < 10; i++) {
        str = str.replace(persianNumbers[i], i).replace(arabicNumbers[i], i);
      }
    }
    return str;
  }
  const [selectedNumberOfContents, setSelectedNumberOfContents] = useState(defaultVal ? defaultVal : "")
  const [show, setShow] = useState(false)



  const formatDateTime = (sDate) => {
    console.log(sDate)
    var lDate = new Date(sDate).toLocaleDateString('fa-IR');
    console.log(555)
    console.log(lDate)
    var d = fixNumbers(lDate.split('/')[2]);
    var dd = d < 10 ? '0' + d : d;
    var yyyy = fixNumbers(lDate.split('/')[0]);
    var mon = fixNumbers(lDate.split('/')[1]);
    var mm = (mon < 10 ? '0' + mon : mon);
    return yyyy + '/' + mm + '/' + dd;


  }

  return (
    <div className="w-full ">
      <div className="flex">
        <label className="font-IRANYekanBold text-[16px] text-black">{label}</label>
        {necessary ?
          <p className="font-IRANYekanBold text-[16px] text-errorRed mr-[2px]">*</p>
          : null}
      </div>
      {disable ?
        <div className={`border-[1px] bg-disableGray h-[48px] w-full mt-2  ${error ? 'border-redError' : 'border-borderGray'}  rounded-[6px] flex justify-start items-center px-2`}>
          <input onChange={onChange} className="h-[34px] w-full focus-visible:outline-none font-IRANYekanBold text-[16px] text-darkGray" value={value} type="text" disabled name="" id="" />
          <div className="mr-3">{leftIcon}</div>
        </div>



        :
        listBox ?
          <div className='w-full mt-2 '>
            <Listbox value={selectedNumberOfContents} onChange={(e) => { setSelectedNumberOfContents(e); onChange(e) }}>
              {/* <Label className="block text-sm/6 font-medium text-gray-900">Assigned to</Label> */}
              <div className="relative w-full">
                <ListboxButton className="relative w-full h-[48px] cursor-default rounded-md bg-white py-1 px-2 text-right  ring-[1px] ring-inset ring-borderGray focus:outline-none  focus:ring-indigo-500 sm:text-sm/6">
                  <span className="flex items-center">
                    {selectedNumberOfContents.name ?
                      <span className="ml-3 block truncate font-IRANYekanMedium text-[16px]">{selectedNumberOfContents.name}</span>

                      :
                      listBoxHolder ?
                        <span className="ml-3 block truncate font-IRANYekanMedium text-[16px] text-darkGray">{listBoxHolder}</span>
                        :
                        <span className="ml-3 block truncate font-IRANYekanMedium text-[16px] text-darkGray">انتخاب کنید</span>
                    }

                  </span>
                  <span className="pointer-events-none absolute inset-y-0 left-0 ml-3 flex items-center pr-2">
                    <SelectBoxIcon aria-hidden="true" />
                  </span>
                </ListboxButton>

                <ListboxOptions
                  transition
                  className="absolute z-10 mt-1 max-h-56 w-full overflow-auto rounded-md bg-white  text-base shadow-lg ring-1 ring-black/5 focus:outline-none data-[closed]:data-[leave]:opacity-0 data-[leave]:transition data-[leave]:duration-100 data-[leave]:ease-in sm:text-sm"
                >
                  {listItems?.map((item) => (
                    <ListboxOption
                      key={item.id}
                      value={item}
                      className="group relative cursor-default select-none py-[7px] px-3 text-gray-900 border-b-[1px] border-black/5 text-[12px] data-[focus]:bg-bgGray"
                    >
                      <div className="flex items-center">
                        <span className="ml-3 block truncate font-IRANYekanMedium text-[14px]  group-data-[selected]:font-IRANYekanBold">
                          {item.name}
                        </span>
                      </div>
                    </ListboxOption>
                  ))}
                </ListboxOptions>
              </div>
            </Listbox>
          </div>
          :
          listBoxM1 ?
            <div className='w-full mt-2 '>
              <Listbox value={selectedNumberOfContents} onChange={(e) => { setSelectedNumberOfContents(e); onChange(e) }}>
                {/* <Label className="block text-sm/6 font-medium text-gray-900">Assigned to</Label> */}
                <div className="relative w-full">
                  <ListboxButton className="relative w-full h-[48px] cursor-default rounded-md bg-white shadow-searchShadow py-1 px-2 text-right  ring-[1px] ring-inset ring-borderGray focus:outline-none  focus:ring-indigo-500 sm:text-sm/6">
                    <span className="flex items-center">
                      {selectedNumberOfContents.name ?
                        <span className="ml-3 block truncate font-IRANYekanExtra text-mainBlue text-[15px]">{selectedNumberOfContents.name}</span>

                        :
                        listBoxHolder ?
                          <span className="ml-3 block truncate font-IRANYekanExtra text-mainBlue text-[15px] ">{listBoxHolder}</span>
                          :
                          <span className="ml-3 block truncate font-IRANYekanExtra text-mainBlue text-[15px] ">انتخاب کنید</span>
                      }

                    </span>
                    <span className="pointer-events-none absolute inset-y-0 left-0 ml-3 flex items-center pr-2">
                      <SelectBoxIcon2 aria-hidden="true" />
                    </span>
                  </ListboxButton>

                  <ListboxOptions
                    transition
                    className="absolute z-10 mt-1 max-h-56 w-full overflow-auto rounded-md bg-white  text-base shadow-lg ring-1 ring-black/5 focus:outline-none data-[closed]:data-[leave]:opacity-0 data-[leave]:transition data-[leave]:duration-100 data-[leave]:ease-in sm:text-sm"
                  >
                    {listItems?.map((item) => (
                      <ListboxOption
                        key={item.id}
                        value={item}
                        className="group relative cursor-default select-none py-[7px] px-3 text-gray-900 border-b-[1px] border-black/5 text-[12px] data-[focus]:bg-bgGray"
                      >
                        <div className="flex items-center">
                          <span className="ml-3 block truncate font-IRANYekanMedium text-[14px]  group-data-[selected]:font-IRANYekanBold">
                            {item.name}
                          </span>
                        </div>
                      </ListboxOption>
                    ))}
                  </ListboxOptions>
                </div>
              </Listbox>
            </div>
            :
            longText ?
              <textarea onChange={onChange} className="border-[1px] p-2 w-full mt-2 border-borderGray rounded-[6px] focus-visible:outline-none font-IRANYekanMedium text-[16px]" rows={5} name="" id=""></textarea>
              :
              search ?
                <div className="border-[1px] h-[48px] w-full mt-2 border-borderGray rounded-[50px] shadow-searchShadow flex justify-start items-center px-4">
                  <input onChange={onChange} className="h-[34px] w-full focus-visible:outline-none font-IRANYekanMedium text-[13px]" placeholder={holder} type="text" name="" id="" />
                  <div className="mr-3">{leftIcon}</div>
                </div>
                :
                date ?
                  <div
                    ref={dateInputRef}
                    onClick={handleContainerClick}
                    className={`relative border-[1px] h-[48px] w-full mt-2 ${error ? "border-redError" : "border-borderGray"
                      } dateInput rounded-[6px] flex items-center px-2 cursor-pointer`}
                  >
                    <DatePicker
                      portal={false}
                      id="test" defaultValue={defaultVal}
                      onChange={(e) => onChange(formatDateTime(e.value))} value={value}
                      className="h-[34px] w-full focus-visible:outline-none font-IRANYekanMedium text-[16px]"
                      type="text" name=""

                    />
                    {!value && (
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[#b3b3b3] font-IRANYekanMedium text-sm pointer-events-none">

                      </span>
                    )}
                    <div className="mr-3">{leftIcon}</div>
                  </div> :
                  Custom1 ?
                    <div className="border-[1px] h-[32px] w-full border-borderGray rounded-[6px]  flex justify-start items-center px-[15px]">
                      <input value={value} defaultValue={defaultVal} onChange={onChange} minLength={min} maxLength={max} className="h-[21px] border-b-[1px] w-full focus-visible:outline-none font-IRANYekanMedium text-[11px]" placeholder={holder} type="text" name="n" id="n" />
                    </div>
                    :
                    password ?

                      <div className={`border-[1px] h-[48px] w-full mt-2  ${error ? 'border-redError' : 'border-borderGray'}  rounded-[6px] flex justify-start items-center px-2`}>
                        <input value={value} onChange={onChange} minLength={min} maxLength={max} type={show ? "text" : "password"} className="h-[34px] w-full focus-visible:outline-none font-IRANYekanMedium text-[16px]" placeholder={holder} name="" id="" />
                        <div className="mr-3  cursor-pointer" onClick={() => setShow(!show)}>{leftIcon}</div>
                      </div>
                      :
                      <div className={`border-[1px] h-[48px] w-full mt-2  ${error ? 'border-redError' : 'border-borderGray'}  rounded-[6px] flex justify-start items-center px-2`}>
                        <input value={value} onChange={onChange} minLength={min} maxLength={max} className="h-[34px] w-full focus-visible:outline-none font-IRANYekanMedium text-[16px]" placeholder={holder} type="text" name="" id="" />
                        <div className="mr-3">{leftIcon}</div>
                      </div>

      }
      {error ?
        <p className='font-IRANYekanBold text-[#f70d1a] text-right text-[12px] mt-1'>{errorText}</p>
        :
        null}
    </div>
  );
};

export default MainInput;
