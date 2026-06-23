import { useState, useRef, useEffect } from 'react'
import { Listbox, ListboxButton, ListboxOption, ListboxOptions } from '@headlessui/react'
import { SelectBoxIcon, SelectBoxIcon2 } from '../../assets/icons';
import { DatePicker, TimePicker } from "zaman";
import Down from '../../assets/icons/UserIcon/Down';
import DateIcon from '../../assets/icons/UserIcon/Date';
import Info from '../../assets/icons/UserIcon/Info';
import Triangle from '../../assets/icons/UserIcon/Triangle';
import Clock from "../../assets/icons/UserIcon/Clock";
import moment from 'jalali-moment';





const MainInput2 = ({ label, leftIcon, necessary, disable, value, holder, listBox, selectableListBox, defaultVal, onChange = () => { }, max, min, onClick,
    listBoxM1,
    listItems, listBoxHolder, longText, longTextDisable, search, error, errorText, date, time, password, Custom1, info, infoText, ...rest }) => {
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
    const [multiSelected, setMultiSelected] = useState(Array.isArray(value) ? value : []);

    useEffect(() => {
        if (selectableListBox) {
            setMultiSelected(Array.isArray(value) ? value : []);
        }
    }, [value, selectableListBox]);

    const wrapperRef = useRef(null);
    const [show, setShow] = useState(false)
    const [infoTap, setInfoTap] = useState(false)
    useEffect(() => {
        setSelectedNumberOfContents(value || "");
    }, [value]);


    useEffect(() => {
        function handleClickOutside(e) {
            if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
                setInfoTap(false);
            }
        }

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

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
        <div ref={wrapperRef} className="w-full">
            <div className="flex">
                <label className="font-IRANYekanBold text-[15px] ">{label}</label>
                {necessary ?
                    <p className="font-IRANYekanBold text-[15px] text-errorRed mr-[2px]">*</p>
                    : null}
                {info ?
                    <div className='relative'>
                        <div onClick={() => setInfoTap(prev => !prev)} className='mr-[2px] pt-[2px] cursor-pointer'><Info /></div>
                        {infoTap &&
                            <div className='absolute -right-[6px] z-50'>
                                <div className='pr-[7px]'><Triangle /></div>
                                <div className='rounded-[10px] bg-mainOrange border-[1px] w-[200px] mt-[-1px] p-2'>
                                    <p className='text-[15px] text-white font-IRANYekanMedium'>{infoText}</p>
                                </div>
                            </div>
                        }
                    </div>

                    : null}
            </div>
            {disable ?
                <div className={`border-[1px]  h-[40px] bg-borderGray w-full mt-2  ${error ? 'border-redError' : 'border-inputBorderGreen'}  rounded-[6px] flex justify-start items-center px-2`}>
                    <input onChange={onChange} className="h-[34px] bg-borderGray w-full focus-visible:outline-none font-IRANYekanBold text-[15px] " value={listBox ? value?.name : value} type="text" disabled name="" id="" />
                    <div className="mr-3">{leftIcon}</div>
                </div>



                :
                listBox ? (
                    selectableListBox ? (
                        <div className="w-full mt-2">
                            {/* حالت چند انتخابی */}
                            <Listbox
                                value={multiSelected}
                                multiple
                                onChange={(arr) => {
                                    setMultiSelected(arr);
                                    onChange(arr); // ✅ آرایه آیتم‌ها
                                }}
                            >
                                <div className="relative w-full">
                                    <ListboxButton className="relative w-full min-h-[40px] cursor-default rounded-md bg-white py-1 px-2 text-right ring-[1px] ring-inset ring-inputBorderGreen">
                                        <span className="flex items-center flex-wrap gap-1">
                                            {multiSelected?.length ? (
                                                multiSelected.map((it) => (
                                                    <span
                                                        key={it.id}
                                                        className="bg-disableGray text-black px-2 py-[2px] rounded-md font-IRANYekanMedium text-[13px]"
                                                    >
                                                        {it.name || it.title}
                                                    </span>
                                                ))
                                            ) : (
                                                <span className="ml-3 truncate font-IRANYekanBold text-[15px]">
                                                    {listBoxHolder || "انتخاب کنید"}
                                                </span>
                                            )}
                                        </span>

                                        <span className="pointer-events-none absolute inset-y-0 left-0 ml-3 flex items-center pr-2">
                                            <Down color={"#7b7b7d"} size={"14px"} />
                                        </span>
                                    </ListboxButton>

                                    <ListboxOptions
                                        transition
                                        className="absolute mt-[3px] max-h-56 w-full overflow-auto border border-darkGray rounded-md bg-white shadow-lg z-50"
                                    >
                                        {listItems?.map((item) => (
                                            <ListboxOption
                                                key={item.id}
                                                value={item}
                                                className="cursor-default py-[7px] px-3 text-[12px] hover:bg-disableGray flex items-center justify-between"
                                            >
                                                {({ selected }) => (
                                                    <>
                                                        <span className="ml-3 truncate font-IRANYekanMedium text-[14px]">
                                                            {item.name || item.title}
                                                        </span>
                                                        <input
                                                            type="checkbox"
                                                            readOnly
                                                            checked={selected}
                                                            className="h-4 w-4"
                                                        />
                                                    </>
                                                )}
                                            </ListboxOption>
                                        ))}
                                    </ListboxOptions>
                                </div>
                            </Listbox>
                        </div>
                    ) : (
                        <div className='w-full mt-2'>
                            <Listbox onFocus={onClick} value={selectedNumberOfContents} onChange={(e) => { setSelectedNumberOfContents(e); onChange(e) }}>
                                <div className="relative w-full">
                                    <ListboxButton className="relative w-full h-[40px] cursor-default rounded-md bg-white py-1 px-2 text-right ring-[1px] ring-inset ring-inputBorderGreen">
                                        <span className="flex items-center">
                                            {defaultVal ?
                                                <span className="ml-3 truncate font-IRANYekanMedium text-[16px]">
                                                    {listItems?.find(x => x.id == defaultVal)?.name}
                                                </span>
                                                :
                                                selectedNumberOfContents?.name ?
                                                    <span className="ml-3 truncate font-IRANYekanMedium text-[15px]">
                                                        {selectedNumberOfContents.name}
                                                    </span>
                                                    :
                                                    listBoxHolder ?
                                                        <span className="ml-3 truncate font-IRANYekanBold text-[15px]">{listBoxHolder}</span>
                                                        :
                                                        <span className="ml-3 truncate font-IRANYekanBold text-[15px]">انتخاب کنید</span>
                                            }
                                        </span>
                                        <span className="pointer-events-none absolute inset-y-0 left-0 ml-3 flex items-center pr-2">
                                            <Down color={'#7b7b7d'} size={'14px'} />
                                        </span>
                                    </ListboxButton>

                                    <ListboxOptions
                                        transition
                                        className="absolute mt-[3px] max-h-56 w-full overflow-auto border border-darkGray rounded-md bg-white shadow-lg z-50"
                                    >
                                        {listItems?.map((item) => (
                                            <ListboxOption
                                                key={item.id}
                                                value={item}
                                                className="cursor-default py-[7px] px-3 text-[12px] hover:bg-disableGray"
                                            >
                                                <span className="ml-3 truncate font-IRANYekanMedium text-[14px]">{item.name || item.title}</span>
                                            </ListboxOption>
                                        ))}
                                    </ListboxOptions>
                                </div>
                            </Listbox>
                        </div>
                    )) :


                    listBoxM1 ?
                        <div className='w-full mt-2 '>
                            <Listbox value={selectedNumberOfContents} onChange={(e) => { setSelectedNumberOfContents(e); onChange(e) }}>
                                {/* <Label className="block text-sm/6 font-medium text-gray-900">Assigned to</Label> */}
                                <div className="relative w-full">
                                    <ListboxButton className="relative w-full h-[40px] cursor-default rounded-md bg-white shadow-searchShadow py-1 px-2 text-right  ring-[1px] ring-inset ring-inputBorderGreen focus:outline-none  focus:ring-indigo-500 sm:text-sm/6">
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
                            <textarea value={value || ""} onChange={onChange} className="border-[1px] p-2 w-full mt-2 border-inputBorderGreen rounded-[6px] focus-visible:outline-none font-IRANYekanMedium text-[15px]" placeholder={holder} rows={5} name="" id=""></textarea>
                            :
                            longTextDisable ?
                                <textarea value={value || ""} onChange={onChange} disabled className="border-[1px] p-2 w-full mt-2 border-inputBorderGreen bg-borderGray rounded-[6px] focus-visible:outline-none font-IRANYekanMedium text-[15px]" placeholder={holder} rows={5} name="" id=""></textarea>
                                :
                                search ?
                                    <div className="border-[1px] h-[40px] w-full mt-2 border-borderGray rounded-[50px] shadow-searchShadow flex justify-start items-center px-4">
                                        <input onChange={onChange} className="h-[34px] w-full focus-visible:outline-none font-IRANYekanMedium text-[13px]" placeholder={holder} type="text" name="" id="" />
                                        <div className="mr-3">{leftIcon}</div>
                                    </div>
                                    :
                                    date ?
                                        <div
                                            ref={dateInputRef}
                                            onClick={handleContainerClick}
                                            className={`relative border h-[40px] w-full mt-2 ${error ? "border-redError" : "border-inputBorderGreen"
                                                } rounded-[6px] flex items-center px-2 cursor-pointer`}
                                        >
                                            {/* Left Icon */}
                                            <div className="absolute left-3 pointer-events-none text-gray-500 flex items-center h-full">
                                                {leftIcon || <DateIcon size={18} />}
                                            </div>

                                            {/* Overlay placeholder (Persian) */}
                                            {/* {!value && (
                                            <span
                                                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#b3b3b3] font-IRANYekanMedium text-sm pointer-events-none"
                                                dir="rtl"
                                            >
                                                انتخاب تاریخ
                                            </span>
                                        )} */}

                                            {/* Zaman DatePicker */}
                                            <DatePicker
                                                portal={true}
                                                popperClassName="z-[9999]"
                                                className="z-[9999]"
                                                id="test"
                                                // defaultValue={selectedNumberOfContents ? moment(selectedNumberOfContents, "jYYYY/jMM/jDD").toDate() : new Date()}
                                                // defaultValue={defaultVal ? moment(defaultVal, "jYYYY/jMM/jDD").toDate() : new Date()}
                                                defaultValue={defaultVal ? moment(defaultVal, "jYYYY/jMM/jDD").toDate() : undefined}
                                                onChange={(e) => onChange(formatDateTime(e.value))}
                                                value={value}
                                                inputClass="
          h-[38px] w-full
          pl-10                      
          bg-transparent
          focus-visible:outline-none
          border-none
          font-IRANYekanMedium
          text-[15px]
        "
                                            />
                                            {/* Clear Button */}
                                            {value && (
                                                <button
                                                    type="button"
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        onChange("");
                                                    }}
                                                    className="absolute left-10 text-gray-500 hover:text-red-500"
                                                >
                                                    ✕
                                                </button>
                                            )}
                                        </div>
                                        :

                                        time ? (
                                            <div
                                                className={`relative border h-[40px] w-full mt-2 ${error ? "border-redError" : "border-inputBorderGreen"
                                                    } rounded-[6px] flex items-center px-2 cursor-pointer`}
                                            >
                                                {/* آیکن سمت چپ */}
                                                <div className="absolute left-3 pointer-events-none text-gray-500 flex items-center h-full">
                                                    {/* اگر آیکن ساعت داری اینجا بذار، در غیر این صورت همین Date هم اوکیه */}
                                                    {leftIcon || <Clock size={18} />}
                                                </div>

                                                {/* placeholder وقتی مقدار نداریم */}
                                                {/* {!value && (
                                                    <span
                                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[#b3b3b3] font-IRANYekanMedium text-sm pointer-events-none"
                                                        dir="rtl"
                                                    >
                                                        انتخاب زمان
                                                    </span>
                                                )} */}

                                                <TimePicker
                                                    portal={false}
                                                    id="time-input"
                                                    defaultValue={defaultVal}
                                                    value={value}
                                                    onChange={(val) => {
                                                        const newVal = val?.value ?? val;
                                                        onChange && onChange(newVal);
                                                    }}
                                                    inputClass="
    h-[38px] w-full
    pl-10
    bg-transparent
    focus-visible:outline-none
    border-none
    font-IRANYekanMedium
    text-[15px]
  "
                                                />

                                            </div>
                                        )
                                            :
                                            Custom1 ?
                                                <div className="border-[1px] h-[32px] w-full border-inputBorderGreen rounded-[6px]  flex justify-start items-center px-[15px]">
                                                    <input value={value} defaultValue={defaultVal} onChange={onChange} minLength={min} maxLength={max} className="h-[21px] border-b-[1px] w-full focus-visible:outline-none font-IRANYekanMedium text-[11px]" placeholder={holder} type="text" name="n" id="n" />
                                                </div>
                                                :
                                                password ?

                                                    <div className={`border-[1px] h-[40px] w-full mt-2  ${error ? 'border-redError' : 'border-inputBorderGreen'}  rounded-[6px] flex justify-start items-center px-2`}>
                                                        <input value={value} onChange={onChange} minLength={min} maxLength={max} type={show ? "text" : "password"} className="h-[34px] w-full focus-visible:outline-none font-IRANYekanMedium text-[15px]" placeholder={holder} name="" id="" />
                                                        <div className="mr-3  cursor-pointer" onClick={() => setShow(!show)}>{leftIcon}</div>
                                                    </div>
                                                    :
                                                    <div className={`border-[1px] h-[40px] w-full mt-2  ${error ? 'border-redError' : 'border-inputBorderGreen'}  rounded-[6px] flex justify-start items-center px-2`}>
                                                        <input value={value} onChange={onChange} minLength={min} maxLength={max} className="h-[34px] w-full focus-visible:outline-none font-IRANYekanMedium text-[15px]" placeholder={holder} type="text" name="" id="" />
                                                        <div className="mr-3">{leftIcon}</div>
                                                    </div>

            }
            {error ?
                <p className='font-IRANYekanBold text-[#f70d1a] text-right text-[12px] mt-1'>{error}</p>
                :
                null}
        </div>
    );
};

export default MainInput2;