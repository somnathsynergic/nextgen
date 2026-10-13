import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import { useNavigate } from "react-router-dom";
import BtnComp from "../../Components/BtnComp";
import { useFormik } from "formik";
import * as Yup from "yup";
import TDInputTemplate from "../../Components/TDInputTemplate";
import VError from "../../Components/VError";
import axios from "axios";
import { url } from "../../Address/BaseUrl";
import { Message } from "../../Components/Message";
import { Empty } from "antd";
import { SyncOutlined } from "@ant-design/icons";
import InfoTags from "../InfoTags";
import { useRef } from "react";
import { OverlayPanel } from 'primereact/overlaypanel';
import SpinComp from "../SpinComp";
function ProductMaster({onClose,onLoading}) {
  const [cat, setCat] = useState([]);
  const navigate=useNavigate()
   const op_vendor = useRef(null);
    const [catID,setCatID] = useState(0)
  var categories = [];
  const [count,setCount]=useState(0)
    const [data,setData]=useState()
  const [loading, setLoading] = useState(false);
  const [checkLoad, setCheckLoad] = useState(false);
  const [exists, setExists] = useState(0);
  const initialValues = {
    cat_id: "",
    prodnm: "",
    ar_no: "",
    pr_no: "",
    md_no: "",
    hsn_code: "",
    // stk_cnt: "",
    prod_make: "",
    prod_des: "",
  };
  const [formValues, setValues] = useState(initialValues);
  const params = useParams();
  useEffect(()=>{onLoading(loading)},[loading])

  const onSubmit = (values) => {
    setLoading(true);
    console.log(values);
    axios
      .post(url + "/api/addproduct", {
        p_id: 0,
        user: localStorage.getItem("email"),
        p_name: values.prodnm,
        p_cat: catID.toString(),
        p_article: values.ar_no,
        p_model: values.md_no,
        p_part: values.pr_no,
        p_hsn: values.hsn_code,
        // p_stock: values.stk_cnt.toString(),
        p_make: values.prod_make,
        p_detailed: values.prod_des,
      })
      .then((res) => {
        setLoading(false);
        setCount(prev=>prev+1)
        if (res.data.suc > 0) {
          Message("success", res.data.msg);
          formik.handleReset();
          onClose()
        } else {
          Message("error", res.data.msg);
        }
      }).catch(err=>{console.log(err); navigate('/error'+'/'+err.code+'/'+err.message)});;;
  };
  const validationSchema = Yup.object({
    // cat_id: Yup.string().required("Category is required"),
    cat_id: Yup.string().required("Category is required"),
    prodnm: Yup.string().required("Product description is required"),
    // hsn_code: Yup.string().required("HSN Code is required").matches(/^[0-9.-]*$/,'Invalid HSN'),
    prod_make: Yup.string().required("Product make is required"),
    // stk_cnt: Yup.number().min(1),
  });

  const formik = useFormik({
    initialValues: initialValues,
    onSubmit,
    validate: (values) => {
      const errors = {};
      console.log(values);
      if (exists>0) {
        // If "extra" is selected, enforce either (CGST + SGST) or IGST
        
          errors.prodnm = "Product already exists";
          // errors.pf_sgst = "Both CGST and SGST must be filled together";
        }
      
     

      return errors;
    },
    validationSchema,
    
    validateOnMount: true,
    enableReinitialize: true,
  });
  useEffect(() => {
    setLoading(true);
    axios.post(url + "/api/getcategory", { id: 0}).then((res) => {
      setLoading(false);
      for (let i = 0; i < res?.data?.msg?.length; i++) {
        categories.push(
          {
          name: res?.data?.msg[i].catg_name,
          code: res?.data?.msg[i].sl_no
        }
      );
      }
      setCat(categories);
    });

    // if (+params.id > 0) {
    //   setLoading(true);

    //   axios.post(url + "/api/getproduct", { id: params.id }).then((res) => {
    //     console.log(res.data.msg);
    //     setData(res.data?.msg)
    //     setLoading(false);
    //     setValues({
    //       cat_id: res?.data?.msg.prod_cat,
    //       prodnm: res?.data?.msg.prod_name,
    //       ar_no: res?.data?.msg.article_no,
    //       pr_no: res?.data?.msg.part_no,
    //       md_no: res?.data?.msg.model_no,
    //       hsn_code: res?.data?.msg.hsn_code,
    //       // stk_cnt: res?.data?.msg.stk_cnt,
    //       prod_make: res?.data?.msg.prod_make,
    //       prod_des: res?.data?.msg.prod_desc,
    //     });
    //   });
    // }
  }, [count]);
  // const onChange = (value) => {
  //   console.log(`selected ${value}`);
  // };

  // const onSearch = (value) => {
  //   console.log('search:', value);
  // };
  return (
    <section  className="bg-transparent dark:bg-[#001529]">
          {/* {params.id>0 && data && <PrintComp toPrint={data} title={'Department'}/>} */}
          {/* <HeadingTemplate
              text={params.id > 0 ? "Update product" : "Add product"}
              mode={params.id>0?1:0}
              title={'Product'}
              data={params.id && data?data:''}
            /> */}
             <h2 className="text-2xl text-green-900 font-bold my-3">
            Add Product
          </h2>
          
          <div className="w-full bg-white p-6 rounded-2xl">
        <SpinComp
          loading={loading}
        >
          <form onSubmit={formik.handleSubmit}>
            <div className="grid gap-4 sm:grid-cols-2 sm:gap-6">
              <div className="sm:col-span-2">
  
                {/* <TDInputTemplate
                  placeholder="Select category..."
                  type="text"
                  label="Category"
                  name="cat_id"
                  formControlName={formik.values.cat_id}
                  handleChange={formik.handleChange}
                  handleBlur={formik.handleBlur}
                  data={cat}
                  mode={2}
                />
                {formik.errors.cat_id && formik.touched.cat_id ? (
                  <VError title={formik.errors.cat_id} />
                ) : null} */}
                  <TDInputTemplate
                placeholder="Select category..."
                type="text"
                label="Category"
                name="cat_id"
                disabled={params.id > 0}
                handleFocus = {e=>op_vendor.current.show(e)}
                formControlName={formik.values.cat_id}
                handleChange={(val) => {
                  formik.setFieldValue("cat_id",val.target.value);
                  if(val.target.value.length>0){
                    op_vendor.current.show(val)
                   
                  }
                  else{
                    op_vendor.current.hide(val)
                    // setOneCode()

                  }
                  console.log(val.target.value);
                }}
                mode={1}
                
              />
                <OverlayPanel
                        ref={op_vendor}
                        // style={{marginLeft:'325px'}}
                        className="w-[57.7%]  border-2 bg-gray-50 border-[#C4F1BE]"
                      >
                        <span className="text-xs text-green-900 italic">
                          Search results for: "{formik.values.cat_id}"
                        </span>
                        <ul class=" divide-y max-h-32 overflow-y-scroll mt-2 divide-gray-200 dark:divide-gray-700">
                          {cat?.filter((e) =>
                            e.name
                              ?.toLowerCase()
                              .includes(formik.values.cat_id?.toLowerCase())
                          ).length > 0 &&
                            cat?.filter((e) => e.name?.toLowerCase().includes(formik.values.cat_id.toLowerCase()))
                              ?.map((lst) => (
                                <li
                                  onClick={(e) => {
                                    op_vendor.current.hide(e);
                                    formik.setFieldValue("cat_id",lst.name)
                                    setCatID(lst.code)
                                  }}
                                                               class="pb-3 cursor-pointer  hover:bg-[#C4F1BE] group active:bg-green-900 rounded-md hover:duration-300 sm:py-1.5"

                                >
                                  <div class="flex items-center rtl:space-x-reverse">
                                <div class="flex-1 min-w-0">
                                  <p class="text-sm p-0.5 w-full text-green-900 group-active:text-white truncate dark:text-white">
                                    {lst.name}
                                  </p>
                                </div>
                              </div>
                                </li>
                              ))}
                          {cat?.filter((e) =>
                            e.name
                              ?.toLowerCase()
                              .includes(formik.values.cat_id?.toLowerCase())
                          ).length == 0 && <Empty />}
                        </ul>
                      </OverlayPanel>
                        {formik.errors.cat_id && formik.touched.cat_id && !catID ? (
                  <VError title={formik.errors.cat_id} />
                ) : null} 
              </div>
              <div className="sm:col-span-2 mb-2">
                <TDInputTemplate
                  placeholder="Type product name..."
                  type="text"
                  label="Product"
                  name="prodnm"
                  formControlName={formik.values.prodnm}
                  handleChange={formik.handleChange}
                  handleBlur={(e) => {
                    formik.handleBlur(e);
                    setCheckLoad(true);
                    axios
                      .post(url + "/api/check_product", { wrd: e.target.value })
                      .then((res) => {
                        console.log(res);
                        setExists(res.data.msg[0]?.count);
                        setCheckLoad(false);
                      });
                  }}
                  mode={1}
                />
 {checkLoad && (
                  // <Tag icon={<SyncOutlined spin />} color="processing">
                  //   Checking...
                  // </Tag>
                  <InfoTags bgCol={'bg-transparent italic'} icon={<SyncOutlined spin />}/>
                )}
                {formik.errors.prodnm && formik.touched.prodnm ? (
                  <VError title={formik.errors.prodnm} />
                ) : null}
              </div>
              <div className="sm:col-span-2 mb-2">
                <TDInputTemplate
                  placeholder="Type product make..."
                  type="text"
                  label="Product make"
                  name="prod_make"
                  formControlName={formik.values.prod_make}
                  handleChange={formik.handleChange}
                  handleBlur={formik.handleBlur}
                  mode={1}
                />

                {formik.errors.prod_make && formik.touched.prod_make ? (
                  <VError title={formik.errors.prod_make} />
                ) : null}
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-3 sm:gap-6 mb-5 ">
              <div className="w-full mt-4">
                <TDInputTemplate
                  placeholder="Type article number..."
                  type="text"
                  label="Article no."
                  name="ar_no"
                  formControlName={formik.values.ar_no}
                  handleChange={formik.handleChange}
                  handleBlur={formik.handleBlur}
                  mode={1}
                />

                {formik.errors.ar_no && formik.touched.ar_no ? (
                  <VError title={formik.errors.ar_no} />
                ) : null}
              </div>
              <div className="w-full mt-4">
                <TDInputTemplate
                  placeholder="Type part no./Type no."
                  type="text"
                  label="Part no./Type No."
                  name="pr_no"
                  formControlName={formik.values.pr_no}
                  handleChange={formik.handleChange}
                  handleBlur={formik.handleBlur}
                  mode={1}
                />

                {formik.errors.pr_no && formik.touched.pr_no ? (
                  <VError title={formik.errors.pr_no} />
                ) : null}
              </div>
              <div className="w-full mt-4">
                <TDInputTemplate
                  placeholder="Type model number..."
                  type="text"
                  label="Model no."
                  name="md_no"
                  formControlName={formik.values.md_no}
                  handleChange={formik.handleChange}
                  handleBlur={formik.handleBlur}
                  mode={1}
                />

                {formik.errors.md_no && formik.touched.md_no ? (
                  <VError title={formik.errors.md_no} />
                ) : null}
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 sm:gap-6">
              <div className="sm:col-span-2">
                <TDInputTemplate
                  placeholder="Type HSN Code..."
                  type="text"
                  label="HSN Code"
                  name="hsn_code"
                  formControlName={formik.values.hsn_code}
                  handleChange={formik.handleChange}
                  handleBlur={formik.handleBlur}
                  mode={1}
                />

                {formik.errors.hsn_code && formik.touched.hsn_code ? (
                  <VError title={formik.errors.hsn_code} />
                ) : null}
              </div>
              {/* <div>
                <TDInputTemplate
                  placeholder="99999"
                  type="number"
                  label="Stock Count"
                  name="stk_cnt"
                  formControlName={formik.values.stk_cnt}
                  handleChange={formik.handleChange}
                  handleBlur={formik.handleBlur}
                  mode={1}
                />

                {formik.errors.stk_cnt && formik.touched.stk_cnt ? (
                  <VError title={formik.errors.stk_cnt} />
                ) : null}
              </div> */}
              <div className="sm:col-span-2">
                <TDInputTemplate
                  placeholder="Type description..."
                  label="Detailed description"
                  name="prod_des"
                  formControlName={formik.values.prod_des}
                  handleChange={formik.handleChange}
                  handleBlur={formik.handleBlur}
                  mode={3}
                />
                {formik.errors.prod_des && formik.touched.prod_des ? (
                  <VError title={formik.errors.prod_des} />
                ) : null}
              </div>
            </div>
            <BtnComp
              mode={"A"}
              onReset={formik.handleReset}
            />
          </form>
        </SpinComp>
      </div>
    </section>
  );
}

export default ProductMaster
