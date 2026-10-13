import React, { useEffect, useState } from "react";
import { routePaths } from "../../Assets/Data/Routes";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { masterheaders } from "../../Assets/Data/ColumnData";
import { url } from "../../Address/BaseUrl";
import axios from "axios";
import Tooltip from "@mui/material/Tooltip";
import AddIcon from "@mui/icons-material/Add";
import { PrinterOutlined } from "@ant-design/icons";
import { motion } from "framer-motion";
import nodata from "../../../src/Assets/Images/nodata.png";
import SkeletonLoading from "../../Components/SkeletonLoading";
import CompositeSearch from "../../Components/CompositeSearch";
import Radiobtn from "../../Components/Radiobtn";
import POTableView from "../../Components/POTableView";
import DialogBox from "../../Components/DialogBox";
import { FloatButton } from 'antd';
import { getVendors } from "../../Functions/getVendors";
import { getProjects } from "../../Functions/getProjects";
import { getProducts } from "../../Functions/getProducts";
function PurchaseOrderView() {
  const [loading, setLoading] = useState(false);
  const rdBtn = [
    { label: "Approved/Pending", value: 1 },
    { label: "In Progress", value: 2 },
    // { label: "Others", value: 3 },
  ];
  const locationpath = useLocation();
  const [value, setValue] = useState(2);
  const [po_data, setPoData] = useState([]);
  const [vendors, setVendors] = useState([]);
  const [vendorList, setVendorList] = useState([]);
  const [projects, setProjects] = useState([]);
  const [projectList, setProjectList] = useState([]);
  const [productList, setProductList] = useState([]);
  const [copy, setCopy] = useState([]);
  const [downloading, setDownloading] = useState(false)
  const [printFlag, setPrintFlag] = useState(0)
  const navigate = useNavigate();
  const [adv_search_lst, setAdvList] = useState([])
  const [offset, setOffset] = useState(0)
  const [lim, setLim] = useState(10)
  const [labels, setLabels] = useState()
  const [visible, setVisible] = useState(false)
  const det = JSON.parse(localStorage.getItem('perm'))
  const [tot,setTotCount] = useState(0)
   const [totProjCount,setTotProjCount] = useState(0)
    const [totVendCount,setTotVendCount] = useState(0)
    const [totProdCount,setTotProdCount] = useState(0)
  const [isSearching, setIsSearching] = useState(false);
  var template =

    locationpath.pathname.split("/")[
    locationpath.pathname.split("/").length - 1
    ];
  console.log(
    locationpath.pathname.split("/")[
    locationpath.pathname.split("/").length - 1
    ]
  );
  const onChange = (e) => {
    console.log("radio checked", e);
    setValue(e);
    setIsSearching(false);

    if (e == 1) {

      setPoData(
        copy.filter(
          (e) =>
            (e.po_status == "A" || e.po_status == "U") && e.fresh_flag == "Y"
        )
      );
      console.log(po_data);
    } else if (e == 2) {
      setPoData(
        copy.filter(
          (e) => e.po_status == 'P' && e.fresh_flag == "Y"
        )
      );
      console.log(po_data);
    }
    else {
      setPoData(
        copy.filter(
          (e) =>
            (e.po_status == "D" || e.po_status == "L") && e.fresh_flag == "Y"
        )
      );
    }
  };
  
  var templateData = masterheaders[template];
  useEffect(() => {
    // NOTE: keep this effect responsible for fetching PO list.
    // If a search is applied, do not overwrite search results.
    

    setLoading(true);

    
    axios
      .post(url + "/api/getpo_1", { id: 0, limit: lim, offset: offset , status : value ==1 ? "('A','U')":"('P')",fresh_flag:'Y'})
      .then((res) => {
        console.log(res);
        setLoading(false);


        const list = res?.data?.msg ?? [];
        // setTotCount(res?.data?.total_count.msg[0].total_count)
        // Base list for searching/filtering.
        setCopy(list.filter((e) => e.fresh_flag == "Y"));

        // Keep po_data aligned with current radio selection (so table doesn't go empty).
        if (value == 1) {
          setPoData(
            list.filter(
              (e) => (e.po_status == "A" || e.po_status == "U") && e.fresh_flag == "Y"
            )
          );
        } else if (value == 2) {
          setPoData(list.filter((e) => e.po_status == "P" && e.fresh_flag == "Y"));
        } else {
          setPoData(
            list.filter(
              (e) => (e.po_status == "D" || e.po_status == "L") && e.fresh_flag == "Y"
            )
          );
        }
        getData()

      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
        navigate("/error" + "/" + err.code + "/" + err.message);
      });
  }, [
    locationpath.pathname.split("/")[
      locationpath.pathname.split("/ ").length - 1
    ],

   
  ]);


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
    localStorage.removeItem("vend_ref");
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
    localStorage.removeItem('amend_flag')
    localStorage.removeItem('amend_note')
    localStorage.removeItem('pur_req')
    localStorage.removeItem("po_created_by");
    localStorage.getItem("pur_req_by")
    localStorage.removeItem("drawing_doc");
    localStorage.removeItem("mdcc_doc");
    localStorage.removeItem("insp_doc");
    localStorage.getItem("pur_proj_by")



  }, [
    locationpath.pathname.split("/")[
    locationpath.pathname.split("/").length - 1
    ],
  ]);

  // NOTE:

  // POTableView relies on `po_data` updates. Here we must update `po_data` on every fetch,
  // including when offset changes. Removing/ignoring this would cause blank table renders.

  
//   const getData = ()=>{
//  axios
//       .post(url + "/api/getvendor", { id: 0 })
//       .then((res) => {
//         console.log(res);
//         setVendors(res?.data.msg);
//         vendorList.length = 0;
//         setVendorList([]);
//         for (let i of res?.data?.msg) {
//           vendorList.push({
//             name: i.vendor_name,
//             code: i.sl_no,
//           });
//         }
//         setVendorList(vendorList);
//       })
//       .catch((err) => {
//         console.log(err);
//         navigate("/error" + "/" + err.code + "/" + err.message);
//       });
//     axios.post(url + "/api/getproject", { id: 0 }).then((res) => {
//       console.log(res);
//       setProjects(res?.data.msg);
//       setProjectList([]);
//       projectList.length = 0;
//       for (let i of res?.data?.msg) {
//         projectList.push({
//           name: i.proj_name,
//           code: i.sl_no,
//         });
//       }
//       setProjectList(projectList);
//     });
//     axios.post(url + "/api/getproduct", { id: 0 }).then((res) => {
//       console.log(res);
//       setProductList(res?.data.msg);
//       setProductList([]);
//       productList.length = 0;
//       for (let i of res?.data?.msg) {
//         productList.push({
//           name: i.prod_name,
//           code: i.sl_no,
//         });
//       }
//       setProductList(productList);
//     });
//   }
  const loadVendors = async(offset, limit) => {
     getVendors(0, offset, limit).then((res) => {
       console.log(res);
       setVendors(res?.data?.msg);
       vendorList.length = 0;
       setVendorList([]);
       setTotVendCount(res?.total_count?.msg[0]?.total_count || 0)
 
       for (let i of res?.vendors?.msg) {
           vendorList.push({
             name: i.vendor_name,
             code: i.sl_no,
           });
         }
         setVendorList(vendorList);
   })
 }
 const loadProjects = async(offset, limit) => {
     getProjects(0, offset, limit).then((res) => {
       console.log(res);
       setProjects(res?.data?.msg);
       setProjectList([]);
       projectList.length = 0;
       setTotProjCount(res?.total_count?.msg[0]?.total_count || 0)
       
       for(let i of res?.projects?.msg) {
         projectList.push({
           name: i.proj_name,
           code: i.sl_no,
         });
       }
       setProjectList(projectList);
     })
 }
 const loadProducts = async(offset, limit) => {
     getProducts(0, offset, limit).then((res) => {
       console.log(res);
       setProductList(res?.data?.msg);
       setProductList([]);
       setTotProdCount(res?.total_count?.msg[0]?.total_count || 0)
 
       productList.length = 0;
       for (let i of res?.products?.msg) {
         productList.push({
           name: i.prod_name,
           code: i.sl_no,
         });
       }
       setProductList(productList);
     })
 }
   const getData =()=>{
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
    //  loadProducts(0,10)
    //  loadProjects(0,10)
    //  loadVendors(0,10)
   }
  const setSearch = (word) => {
    setValue(0);
    // setIsSearching(true);
    // setLoading(true)
    //  axios

    //   .post(url + "/api/getpo_1_srch", { searchVal:word, limit: lim, offset: offset , status : value ==1 ? "('A','U')":"('P')",fresh_flag:'Y'})
    //   .then((res) => {
    //     console.log(res);
    //     setLoading(false);
         
    //     const list = res?.data?.data?.msg ?? [];
    //     setTotCount(res?.data?.total_count.msg[0].total_count)
    //     // Base list for searching/filtering.
    //     setCopy(list.filter((e) => e.fresh_flag == "Y"));
        
    //     // Keep po_data aligned with current radio selection (so table doesn't go empty).
    //     if (value == 1) {
    //       setPoData(
    //         list.filter(
    //           (e) => (e.po_status == "A" || e.po_status == "U") && e.fresh_flag == "Y"
    //         )
    //       );
    //     } else if (value == 2) {
    //       setPoData(list.filter((e) => e.po_status == "P" && e.fresh_flag == "Y"));
    //     } else {
    //       setPoData(
    //         list.filter(
    //           (e) => (e.po_status == "D" || e.po_status == "L") && e.fresh_flag == "Y"
    //         )
    //       );
    //     }
    //   })
    //   .catch((err) => {
    //     console.log(err);
    //     setLoading(false);
    //     navigate("/error" + "/" + err.code + "/" + err.message);
    //   });
    setPoData(
      copy?.filter(
        (e) =>
          (e?.po_no?.toLowerCase().includes(word?.toLowerCase()) ||
            e?.vendor_name?.toLowerCase().includes(word?.toLowerCase()) ||
            e?.proj_name?.toLowerCase().includes(word?.toLowerCase()) ||
            e?.proj_id?.toLowerCase().includes(word?.toLowerCase()) ||
            e?.po_issue_date?.toLowerCase().includes(word?.toLowerCase()) ||
            (!e?.proj_name && 'Warehouse'.toLowerCase().includes(word?.toLowerCase())) ||
            e?.created_by?.toLowerCase().includes(word?.toLowerCase())) &&
          e.fresh_flag == "Y"
      )
    );
  };
  const onAdvSearch = (val1, val2, val3, val4, val5, val6, val7) => {
    console.log(val1, val2, val7);

    setValue(0);
    // setVisible(true)
    axios.post(url + '/api/advanced_search_po', { vendor_id: val1, project_id: val2, part_no: val3, prod_id: val4, from_dt: val5, to_dt: val6, make: val7 }).then(res => {
      console.log(res)
      setAdvList(res?.data?.msg.filter((e) => e.fresh_flag == "Y"))
      if (res?.data?.msg?.length)
        setVisible(true)

    })

  };
  return (
    <>
      <div className="flex items-center  justify-end h-14 -mt-[72px] w-auto dark:bg-[#22543d] md:flex-row space-y-3 md:space-y-0 rounded-lg">
        {det.po != 1 && <>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3, type: "just" }}
            className="w-full hidden md:block  md:w-auto sm:flex sm:flex-col md:flex-row space-y-2 md:space-y-0 items-stretch md:items-center justify-end md:space-x-3 flex-shrink-0"
          >
            <Tooltip title={"Create Vendor Order"}>
              <Link
                to={routePaths.PURCHASEORDERFORM + "F/" + 0}
                type="submit"
                className="flex items-center justify-center border-2 border-white border-r-0 text-white bg-green-900 hover:bg-primary-800 text-nowrap rounded-l-md transition ease-in-out  active:scale-90 text-sm p-1 px-2 dark:bg-gray-800 dark:text-white dark:hover:bg-primary-700 focus:outline-none shadow-lg  hover:duration-500 hover:shadow-lg dark:focus:ring-primary-800 ml-2 capitalize"
              >
                <AddIcon className="text-sm" /> {"Create Vendor Orders"}
              </Link>
            </Tooltip>
          </motion.div>
          <motion.button
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.3, type: "just" }}
            onClick={() => {
              setPrintFlag(1)
              setTimeout(() => {
                setPrintFlag(0)
              }, 1000);
            }}
            className={
              "bg-white border-2 border-l-0 text-green-900 font-semibold text-lg rounded-r-full p-0.5 shadow-lg"
            }
          >
            <Tooltip title="Print this table" arrow>
              <PrinterOutlined />
            </Tooltip>
          </motion.button>
        </>
        }
      </div>
      <div className="flex justify-between items-center">
        <Radiobtn
          data={rdBtn}
          val={value}
          onChangeVal={(value) => {
            console.log(value);
            onChange(value);
          }}
        />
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
            set_eight_lbl: 'Make',
            set_eight: ''
          }}
          onReset={() => {
            // setPoData(copy);
            setValue(2);
          }}
          //  loadProjects={(offset, limit) => { loadProjects(offset, limit) }}
          // loadVendors={(offset, limit) => { loadVendors(offset, limit) }}
          // loadProducts={(offset, limit) => { loadProducts(offset, limit) }}
          // totProdCount={totProdCount}
          // totProjCount={totProjCount}
          // totVendCount={totVendCount} 

          onSubmit={(values) => {
            console.log(values);
            setLabels(values)
            setVisible(true)
            onAdvSearch(values.code_one, values.code_two, values.val_three, values.code_four, values.val_five, values.val_six, values.val_eight);
          }}
        />
      </div>

      {loading && <SkeletonLoading />}

      {copy.length > 0 && !loading && (<>
        <POTableView
        flag = {0}
          po_data={po_data}
          total_count={tot}
          print={printFlag}
          title={"Vendor Orders"}
          pageChange={(offset,lim)=>{setOffset(offset);setLim(lim)}}
          setSearch={(values) => setSearch(values)}
        />
        {/* <Tooltip title="Export Excel">
          <FloatButton className="active:scale-90 duration-300 group border border-green-900" shape="square" icon={!downloading ? <FileExcelOutlined className="text-green-900 font-bold group-hover:text-white" /> : <LoadingOutlined spin className="text-green-900 font-bold group-hover:text-white" />} style={{ marginRight: 24, marginBottom: 48, background: '#014737', color: 'white' }} onClick={() => {
            if (po_data.length) {
              setDownloading(true)
              axios.post(url + '/api/po_dashboard_report', { flag: 0 }).then(res => {
                handleExport(res.data.msg)
                setDownloading(false)

              })
            }
            else {
              Message('error', 'No data to export')
            }



          }} />
        </Tooltip> */}
      </>
      )}
      {copy.length == 0 && loading == false && (
        <div className="flex-col ml-72 mx-auto justify-center items-center">
          <motion.img
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, type: "spring" }}
            src={nodata}
            className="h-96 w-96 2xl:ml-48 2xl:h-full"
            alt="Flowbite Logo"
          />
          <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, type: "spring" }}
            className="h-12 text-green-900 -mt-16 ml-9 2xl:ml-48 2xl:h-24 font-bold"
          >
            Please create something to view data here!!
          </motion.h2>
        </div>
      )}
      <DialogBox
        visible={visible}
        flag={21}
        data={{ list: adv_search_lst, labels: labels }}
        onPress={() => setVisible(false)}
      />
    </>
  );
}

export default PurchaseOrderView;
