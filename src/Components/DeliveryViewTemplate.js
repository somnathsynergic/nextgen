import React, { useEffect, useState } from "react";
import { routePaths } from "../Assets/Data/Routes";
import { Link, useNavigate, useParams } from "react-router-dom";
import { url } from "../Address/BaseUrl";
import axios from "axios";
import { motion } from "framer-motion";
import nodata from "../../src/Assets/Images/nodata.png";
import { EditOutlined } from "@ant-design/icons";
import SkeletonLoading from "../Components/SkeletonLoading";
import CompositeSearch from "./CompositeSearch";
import DialogBox from "./DialogBox";
import InfoTags from "./InfoTags";
import Pagination from "./Pagination";
import { Tabs } from 'antd';
function DeliveryViewTemplate({ flag }) {
  const [viewKey,setViewKey] = useState(1)
  const [first, setFirst] = useState(0);
  const [rows, setRows] = useState(10);
  const [searchVal, setSearchVal] = useState("");
  const [loading, setLoading] = useState(false);
  const [delFlag, setDelFlag] = useState();

  const items= [
  {
    key: '1',
    label: 'Non-Siemens',
    children: '',
  },
  {
    key: '2',
    label: 'Siemens',
    children: '',
  },
 
];

  const onPageChange = (event) => {
    setFirst(event.first);
    setRows(event.rows);
  };

  const rdBtn = [
    { label: "Uploaded", value: 1 },
    { label: "Yet to upload", value: 2 },
  ];
  const [value, setValue] = useState(0);
  const [po_data, setPoData] = useState([]);
  const [vendors, setVendors] = useState([]);
  const [vendorList, setVendorList] = useState([]);
  const [projects, setProjects] = useState([]);
  const [projectList, setProjectList] = useState([]);
  const [copy, setCopy] = useState([]);
  const [productList, setProductList] = useState([]);
  const [adv_search_lst,setAdvList] = useState([])
  const [labels,setLabels] = useState()
  const [visible,setVisible] = useState(false)
  const params = useParams();
  const navigate = useNavigate();
    const onChange = (key) => {
  console.log(key);
  setViewKey(key)
  if(key==1){
   axios.post(url + "/api/getpofordelivery", { id: 0 }).then((res) => {
      console.log(res);
      setLoading(false);
          setCopy(res?.data?.msg.filter(e=>e.po_status=='A'));
          setPoData(res?.data?.msg.filter(e=>e.po_status=='A'));
    });
  }
  else{
 axios.post(url + "/api/getsiemensfordelivery", { id: 0 }).then((res) => {
      console.log(res);
      setLoading(false);
          setCopy(res?.data?.msg);
          setPoData(res?.data?.msg);
    });
  }
};
  const getData =() => {
    axios
      .post(url + "/api/getvendor", { id: 0 })
      .then((res) => {
        console.log(res);
        setVendors(res?.data.msg);
        vendorList.length = 0;
        setVendorList([]);
        for (let i of res?.data?.msg) {
          vendorList.push({
            name: i.vendor_name,
            code: i.sl_no,
          });
        }
        setVendorList(vendorList);
      })
      .catch((err) => {
        console.log(err);
        navigate("/error" + "/" + err.code + "/" + err.message);
      });
    axios.post(url + "/api/getproject", { id: 0 }).then((res) => {
      console.log(res);
      setProjects(res?.data.msg);
      setProjectList([]);
      projectList.length = 0;
      for (let i of res?.data?.msg) {
        projectList.push({
          name: i.proj_name,
          code: i.sl_no,
        });
      }
      setProjectList(projectList);
    });
    axios.post(url + "/api/getproduct", { id: 0 }).then((res) => {
      console.log(res);
      setProductList(res?.data.msg);
      setProductList([]);
      productList.length = 0;
      for (let i of res?.data?.msg) {
        productList.push({
          name: i.prod_name,
          code: i.sl_no,
        });
      }
      setProductList(productList);
    });
  }
  const onAdvSearch = (val1, val2,val3,val4,val5,val6,val7,val8) => {
    console.log(val1, val2);
    // let labels = {
    //   vendor_id:val1,
    //   project_id:val2,
    //   vendor_id:val1,
    //   vendor_id:val1,
    //   vendor_id:val1,
    //   vendor_id:val1,
    // }
    setValue(0);
    // setVisible(true)
    axios.post(url+'/api/advanced_search_delivery',{vendor_id:val1,project_id:val2,part_no:val3,prod_id:val4,from_dt:val5,to_dt:val6,invoice:val7,make:val8}).then(res=>{
      console.log(res)
      setAdvList(res?.data?.msg)
      if(res?.data?.msg?.length)
      setVisible(true)
    
    })
    // setPoData(
    //   copy?.filter(
    //     (e) =>
    //       e?.vendor_name?.toLowerCase().includes(val1?.toLowerCase()) &&
    //       e?.proj_name?.toLowerCase().includes(val2?.toLowerCase()) &&
    //       e.fresh_flag == "Y"
    //   )
    // );
  };
  useEffect(() => {
    localStorage.removeItem("id");
    localStorage.removeItem("po_issue_date");
    localStorage.removeItem("po_status");
    localStorage.removeItem("po_no");
    localStorage.removeItem("po_comments");
    localStorage.removeItem("order_id");
    localStorage.removeItem("order_date");
    localStorage.removeItem("order_type");
    localStorage.removeItem("proj_name");
    localStorage.removeItem("vendor_name");
    localStorage.removeItem("itemList");
    localStorage.removeItem("terms");
    localStorage.removeItem("termList");
    localStorage.removeItem("ship_to");
    localStorage.removeItem("bill_to");
    localStorage.removeItem("ware_house_flag");
    localStorage.removeItem("notes");
    localStorage.removeItem("mdcc_flag");
    localStorage.removeItem("mdcc");
    localStorage.removeItem("insp_flag");
    localStorage.removeItem("insp");
    localStorage.removeItem("drawing_flag");
    localStorage.removeItem("drawing");
    localStorage.removeItem("dt");
    setViewKey(viewKey)
    console.log('viewKey=',viewKey)
    setLoading(true);
    // if(viewKey==1){
      
    axios.post(url + "/api/getpofordelivery", { id: 0 }).then((res) => {
      console.log(res);
      setLoading(false);
          setCopy(res?.data?.msg.filter(e=>e.po_status=='A'));
          setPoData(res?.data?.msg.filter(e=>e.po_status=='A'));
          getData()
    });
  // }
  // else{
    //  axios.post(url + "/api/getsiemens", { id: 0 }).then((res) => {
    //   console.log(res);
    //   setLoading(false);
    //       setCopy(res?.data?.msg);
    //       setPoData(res?.data?.msg);
    // });
  // }
  }, []);

  const search = (value) => {
    setLoading(true);
    if (flag == "C") {
      axios.post(url + "/api/getdelbypo", { po: value }).then((res) => {
        console.log(res);
        setLoading(false);
        setCopy(res?.data?.msg);
        setPoData(res?.data?.msg);
      });
    } else {
      axios.post(url + "/api/getmdccbypo", { po: value }).then((res) => {
        console.log(res);
        setLoading(false);
        setCopy(res?.data?.msg);
        setPoData(res?.data?.msg);
      });
    }
  };
  const setSearch = (word) => {
    setPoData(
      copy?.filter(
        (e) =>
          e?.po_no?.toLowerCase().includes(word?.toLowerCase()) ||
        e?.proj_id?.toLowerCase().includes(word?.toLowerCase()) ||
        e?.proj_name?.toLowerCase().includes(word?.toLowerCase()) ||
        e?.vendor_name?.toLowerCase().includes(word?.toLowerCase()) ||
        (!e?.proj_name && 'Warehouse'.toLowerCase().includes(word?.toLowerCase())) ||

          e?.created_by?.toLowerCase().includes(word?.toLowerCase())
      )
    );
  };
  return (
    <>
    <div className="flex justify-end -mt-16"> 

    <CompositeSearch
          data={{
            set_one: vendorList,
            set_two: projectList,
            set_one_lbl: "Vendors",
            set_two_lbl: "Projects",

            set_three: '',
            set_four: productList,
            set_three_lbl: "Part No./Type No.",
            set_four_lbl: "Items",

            set_five: '',
            set_six: '',
            set_five_lbl: "From",
            set_six_lbl: "To",

            set_seven: '',
            set_seven_lbl: "Invoice No.",

             set_eight_lbl:'Make',
            set_eight:''
          }}
          flag={2}
          onReset={() => {
            // setPoData(copy);
            setValue(0);
          }}
          onSubmit={(values) => {
            console.log(values);
            setLabels(values)
            setVisible(true)
            onAdvSearch(values.code_one, values.code_two,values.val_three,values.code_four,values.val_five,values.val_six,values.val_seven,values.val_eight);
          }}
        />
    </div>
      
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, type: "spring", stiffness: 30 }}
      >
        <div class="flex flex-col p-1 bg-green-900 rounded-full my-3 dark:bg-[#22543d] md:flex-row items-center justify-between space-y-3 md:space-y-0 md:space-x-4 ">
          <div class="w-full relative flex justify-normal">
            <div class="flex items-center justify-between w-11/12">
              <motion.h2
                initial={{ opacity: 0, y: -50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, type: "just" }}
                class="text-xl w-48 capitalize text-nowrap font-bold text-white dark:text-white sm:block hidden mx-5"
              >
                {flag == "C" ? "MRN" : "DeliveryDetails"}
              </motion.h2>

              <label for="simple-search" class="sr-only">
                Search
              </label>
              <div class="relative w-full -right-6 2xl:-right-12">
                <div class="absolute inset-y-0 left-0 flex items-center md:ml-4 pl-3 pointer-events-none">
                  <svg
                    aria-hidden="true"
                    class="w-5 h-5 text-gray-500 dark:text-gray-400"
                    fill="currentColor"
                    viewbox="0 0 20 20"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z"
                      clip-rule="evenodd"
                    />
                  </svg>
                </div>
                <motion.input
                  type="text"
                  id="simple-search"
                  initial={{ opacity: 0, width: 0 }}
                  animate={{ opacity: 1, width: "106%" }}
                  transition={{ delay: 1.1, type: "just" }}
                  class="bg-white border rounded-full  border-emerald-500 text-gray-800 text-sm  block w-full  pl-10 dark:bg-gray-800 md:ml-4  duration-300 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500"
                  placeholder="Search"
                  required=""
                  onChange={(text) => setSearch(text.target.value)}
                />
              </div>
            </div>
          </div>
        </div>
      </motion.section>
      {loading && <SkeletonLoading />}
      
      <div class="relative overflow-x-auto flex w-full">
      <Tabs defaultActiveKey="1" style={{background:'white', width:150, padding:10,borderTopLeftRadius:10,borderBottomLeftRadius:10,height:'10%',boxShadow:' 0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19)'}} items={items} tabPosition="left" onChange={onChange} />

        {!loading && copy.length > 0 && (
          <div className="flex w-full">
        {viewKey == 1 &&<>
          <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, type: "spring", stiffness: 30 }}
          >
            <table class="w-full text-sm text-left rtl:text-right shadow-lg text-green-900dark:text-gray-400">
              <thead class=" text-md  text-gray-700 capitalize   bg-[#C4F1BE] dark:bg-gray-700 dark:text-gray-400">
                <tr>
                  <th scope="col" class="p-4 w-1/3">
                    #
                  </th>
                  <th scope="col" class="p-4 w-1/3">
                    PO No.
                  </th>
                  <th scope="col" class="p-4 w-1/3">
                    Vendor
                  </th>
                  <th scope="col" class="p-4 w-1/3">
                    Intended For
                  </th>
                  <th scope="col" class="p-4 w-1/3">
                    Invoice(s)
                  </th>
                  <th scope="col" class="p-4 w-1/3">
                    Created By
                  </th>
                  <th scope="col" class="p-4 w-1/3">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {po_data &&
                  po_data?.slice(first, rows + first).map((item) => (
                    <tr onClick = {()=>{

                      if(flag == "C")
                            navigate(routePaths.DELIVERYCUSTOMERFORM +
                                item.sl_no +
                                "/" +
                                encodeURIComponent(item.po_no))
                              else navigate(routePaths.TESTCERTFORM + item.sl_no)
                    }} 
                    
                    // class="bg-white hover:duration-500 text-[10.5px] hover:text-green-900 cursor-pointer hover:bg-gray-200 text-nowrap border-b dark:bg-gray-800 dark:border-gray-700"
                    
                    
                     className={
                    +Math.floor(
                          (new Date().getTime() -
                            new Date(item.created_at).getTime()) /
                            1000
                        ) < 1800
                        ? "bg-[#ffe4c4] px-4 py-4 w-1/6 text-green-900 font-bold text-[12.5] cursor-pointer duration-500 hover:bg-gray-200 hover:duration-500 delay-700 border-b dark:bg-gray-800 hover:text-green-900 dark:border-gray-700 text-nowrap"
                        : "bg-white border-b px-4 py-4 w-1/6 text-green-900 font-bold text-[12.5] hover:text-green-900 cursor-pointer hover:bg-gray-200 dark:bg-gray-800 hover:duration-500 dark:border-gray-700  text-nowrap"
                     
                  }
                    
                    >
                     
                      <th
                        scope="row"
                        class="px-4 py-4 w-1/4 font-medium text-gray-900 whitespace-nowrap dark:text-white"
                      >
                      {/* <Tag color="#4FB477" className="rounded-full"> {item.sl_no}</Tag>  */}
                      {item.sl_no}
                      </th>
                      <td class="px-4 py-4 w-1/3 text-green-900 font-bold text-wrap text-[12.5px]">{item.po_no}
                      <p class="text-[10.5px] text-gray-500 italic">
                       <span>
                          {" "}
                        PO Created{" "}
                          {+Math.floor(
                            (new Date().getTime() -
                              new Date(item.created_at).getTime()) /
                              1000
                          ) < 60
                            ? +Math.floor(
                                (new Date().getTime() -
                                  new Date(item.created_at).getTime()) /
                                  1000
                              ).toFixed(0) + " second(s) ago"
                            : +Math.floor(
                                (new Date().getTime() -
                                  new Date(item.created_at).getTime()) /
                                  1000
                              ) /
                                60 <
                              60
                            ? (
                                +Math.floor(
                                  (new Date().getTime() -
                                    new Date(item.created_at).getTime()) /
                                    1000
                                ) / 60
                              ).toFixed(0) + " minute(s) ago"
                            : +Math.floor(
                                (new Date().getTime() -
                                  new Date(item.created_at).getTime()) /
                                  1000
                              ) /
                                3600 <
                              24
                            ? (
                                +Math.floor(
                                  (new Date().getTime() -
                                    new Date(item.created_at).getTime()) /
                                    1000
                                ) / 3600
                              ).toFixed(0) + " hour(s) ago"
                            : +Math.floor(
                                (new Date().getTime() -
                                  new Date(item.created_at).getTime()) /
                                  1000
                              ) /
                                (3600 * 24) <
                              31
                            ? (
                                +Math.floor(
                                  (new Date().getTime() -
                                    new Date(item.created_at).getTime()) /
                                    1000
                                ) /
                                (3600 * 24)
                              ).toFixed(0) + " day(s) ago":""}
                              </span>
                              </p>
                      
                      </td>
                      <td class="px-4 py-4 w-1/3 text-gray-600 text-wrap text-xs">{item.vendor_name}</td>
                      <td class="px-4 py-4 w-1/3 text-gray-600 text-wrap text-xs">{item.proj_name?item.proj_name+'('+item.proj_id+')':'Warehouse'}</td>
                      <td class="px-6 py-4 w-1/3 text-green-900 font-bold"><InfoTags color="#014737" bgCol="rounded-full" text={item.invoice_count}/></td>
                      <td class="px-4 py-4 w-1/4 text-gray-600 text-wrap text-xs">{item.created_by}({item.created_at?.split('T')[0]}-{item.created_at?.split('T')[1]})</td>
                      <td class="px-4 py-4 w-1/3 text-gray-600 flex gap-3">
                        {/* <Link
                          to={
                            flag == "C"
                              ? routePaths.DELIVERYCUSTOMERFORM +
                                item.sl_no +
                                "/" +
                               encodeURIComponent(item.po_no)
                              : routePaths.TESTCERTFORM + item.sl_no
                          }
                        > */}
                          <EditOutlined class="text-md text-green-900" />
                        {/* </Link> */}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
            {/* <Paginator
              first={first}
              rows={rows}
              totalRecords={po_data?.length}
              rowsPerPageOptions={[3, 5, 10, 15, 20, 30, po_data?.length]}
              onPageChange={onPageChange}
            /> */}
            <Pagination  first={first}
              rows={rows}
              totalRecords={po_data?.length}
              rowsPerPageOptions={[3, 5, 10, 15, 20, 30, po_data?.length]}
              onPageChange={onPageChange}
              />
          </motion.section>
          
        </>

}
{/* {viewKey} */}
{
  viewKey == 2 &&  <>
  <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, type: "spring", stiffness: 30 }}
          >
            <table class="w-full text-sm text-left rtl:text-right shadow-lg text-green-900dark:text-gray-400">
              <thead class=" text-md  text-gray-700 capitalize   bg-[#C4F1BE] dark:bg-gray-700 dark:text-gray-400">
                <tr>
                  <th scope="col" class="p-4 w-1/3">
                    #
                  </th>
                  <th scope="col" class="p-4 w-1/3">
                    PO No.
                  </th>
                  <th scope="col" class="p-4 w-1/3">
                    Vendor
                  </th>
                  <th scope="col" class="p-4 w-1/3">
                    Intended For
                  </th>
                  <th scope="col" class="p-4 w-1/3">
                    Invoice(s)
                  </th>
                  <th scope="col" class="p-4 w-1/3">
                    Created By
                  </th>
                  <th scope="col" class="p-4 w-1/3">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {po_data &&
                  po_data?.slice(first, rows + first).map((item) => (
                    <tr onClick = {()=>{

                       navigate(routePaths.SIEMENSMRNFORM+
                                item.sl_no +
                                "/" +
                               encodeURIComponent(item.po_no))
                    }} 
                    
                    // class="bg-white hover:duration-500 text-[10.5px] hover:text-green-900 cursor-pointer hover:bg-gray-200 text-nowrap border-b dark:bg-gray-800 dark:border-gray-700"
                    
                    
                     className={
                    +Math.floor(
                          (new Date().getTime() -
                            new Date(item.created_at).getTime()) /
                            1000
                        ) < 1800
                        ? "bg-[#ffe4c4] px-4 py-4 w-1/6 text-green-900 font-bold text-[12.5] cursor-pointer duration-500 hover:bg-gray-200 hover:duration-500 delay-700 border-b dark:bg-gray-800 hover:text-green-900 dark:border-gray-700 text-nowrap"
                        : "bg-white border-b px-4 py-4 w-1/6 text-green-900 font-bold text-[12.5] hover:text-green-900 cursor-pointer hover:bg-gray-200 dark:bg-gray-800 hover:duration-500 dark:border-gray-700  text-nowrap"
                     
                  }
                    
                    >
                      <th
                        scope="row"
                        class="px-4 py-4 w-1/4 font-medium text-gray-900 whitespace-nowrap dark:text-white"
                      >
                      {/* <Tag color="#4FB477" className="rounded-full"> {item.sl_no}</Tag>  */}
                      {item.sl_no}
                      </th>
                      <td class="px-4 py-4 w-1/3 text-green-900 font-bold text-wrap text-[12.5px]">{item.po_no}
                      <p class="text-[10.5px] text-gray-500 italic">
                       <span>
                          {" "}
                        PO Created{" "}
                          {+Math.floor(
                            (new Date().getTime() -
                              new Date(item.created_at).getTime()) /
                              1000
                          ) < 60
                            ? +Math.floor(
                                (new Date().getTime() -
                                  new Date(item.created_at).getTime()) /
                                  1000
                              ).toFixed(0) + " second(s) ago"
                            : +Math.floor(
                                (new Date().getTime() -
                                  new Date(item.created_at).getTime()) /
                                  1000
                              ) /
                                60 <
                              60
                            ? (
                                +Math.floor(
                                  (new Date().getTime() -
                                    new Date(item.created_at).getTime()) /
                                    1000
                                ) / 60
                              ).toFixed(0) + " minute(s) ago"
                            : +Math.floor(
                                (new Date().getTime() -
                                  new Date(item.created_at).getTime()) /
                                  1000
                              ) /
                                3600 <
                              24
                            ? (
                                +Math.floor(
                                  (new Date().getTime() -
                                    new Date(item.created_at).getTime()) /
                                    1000
                                ) / 3600
                              ).toFixed(0) + " hour(s) ago"
                            : +Math.floor(
                                (new Date().getTime() -
                                  new Date(item.created_at).getTime()) /
                                  1000
                              ) /
                                (3600 * 24) <
                              31
                            ? (
                                +Math.floor(
                                  (new Date().getTime() -
                                    new Date(item.created_at).getTime()) /
                                    1000
                                ) /
                                (3600 * 24)
                              ).toFixed(0) + " day(s) ago":""}
                              </span>
                              </p>
                      
                      </td>
                      <td class="px-4 py-4 w-1/3 text-gray-600 text-wrap text-xs">{item.vendor_name}</td>
                      <td class="px-4 py-4 w-1/3 text-gray-600 text-wrap text-xs">{item.proj_name?item.proj_name+'('+item.proj_id+')':'Warehouse'}</td>
                      <td class="px-6 py-4 w-1/3 text-green-900 font-bold"><InfoTags color="#014737" bgCol="rounded-full" text={item.invoice_count||0}/></td>
                      <td class="px-4 py-4 w-1/4 text-gray-600 text-wrap text-xs">{item.created_by}({item.created_at?.split('T')[0]}-{item.created_at?.split('T')[1]})</td>
                      <td class="px-4 py-4 w-1/3 text-gray-600 flex gap-3">
                        {/* <Link
                          to={
                           routePaths.SIEMENSMRNFORM+
                                item.sl_no +
                                "/" +
                               encodeURIComponent(item.po_no)
                             
                          }
                        > */}
                          <EditOutlined class="text-md text-green-900" />
                        {/* </Link> */}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
            {/* <Paginator
              first={first}
              rows={rows}
              totalRecords={po_data?.length}
              rowsPerPageOptions={[3, 5, 10, 15, 20, 30, po_data?.length]}
              onPageChange={onPageChange}
            /> */}
            <Pagination  first={first}
              rows={rows}
              totalRecords={po_data?.length}
              rowsPerPageOptions={[3, 5, 10, 15, 20, 30, po_data?.length]}
              onPageChange={onPageChange}
              />
          </motion.section>
            {/* {copy.length == 0 && loading == false && (
        <div class="flex-col ml-72 mx-auto justify-center items-center">
          <motion.img
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, type: "spring" }}
            src={nodata}
            class="h-96 w-96 2xl:ml-48 2xl:h-full"
            alt="Flowbite Logo"
          />
          <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, type: "spring" }}
            class="h-12 text-green-900 -mt-16  2xl:ml-48 2xl:h-24 font-bold"
          >
            You can either create or search to view any record here!
          </motion.h2>
        </div>
      )} */}
          </>
}
          </div>
            
        )}
      </div>
      <DialogBox
        visible={visible}
        flag={23}
        data={{list:adv_search_lst,labels:labels}}
        onPress={() => setVisible(false)}
      />
    </>
  );
}

export default DeliveryViewTemplate;
