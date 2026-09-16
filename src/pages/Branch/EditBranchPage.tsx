
import { useEffect, useState } from "react";
import { Formik, Form, Field } from "formik";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import Button from "../../components/common/Button";
import MapAddressSelector from "@/components/common/MapAddressSelector";
// import api from "../../../lib/api/api";
import { CreateBranchSchema } from "../../features/branch/schemas/CreateBranchSchema";
import { IoArrowBack } from "react-icons/io5";
import { BsBuildingFillAdd } from "react-icons/bs";
import {  useNavigate, useParams } from "react-router-dom";
import api from "@/lib/api/api";
import toast from "react-hot-toast";
import type { BranchDetailApi, BranchDetailResponse } from "@/types/types";
import { getApiErrorMessage } from "@/utils/apiErrorMessage";

const EditBranchPage = () => {
  const [status] = useState<"idle" | "submitting" | "success" | "error">(
    "idle"
  );
  const [message] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const [initialValues,setInitialValues] = useState({
    name: "",
    location: "",
    address: "",
    latitude: 0,
    longitude: 0,
    phone: "",
    email: "",
    description: "",
  });

  const navigate = useNavigate();
  const { id } = useParams();
  const isEditMode = !!id;
  const [, setBranch] = useState<BranchDetailApi | null>(null);


  const featchBranch = async()=>{
    try {
      setLoading(true)
      
      const res  =await api.get<BranchDetailResponse>("/branch/"+id)
      const branchData = res.data.data;

      setBranch(res.data.data)
      setInitialValues({
        name: branchData.name,
        location: branchData.location||"",
        address: branchData?.address?.city+", "+branchData.address?.country,
        latitude: 0,
        longitude: 0,
        phone: "",
        email: "",
        description: "",
      });
        
      toast.success(res.data.message);
      setLoading(false)

    } catch (error) {
      setLoading(false)

      const message =
      getApiErrorMessage(error) || "Something went wrong. Please try again.";
    toast.error(message);
    console.error(error); // optional: log the full error

      
    }
  }

  useEffect(()=>{
    featchBranch()
  },[])

  if (loading) {
    return (
      <div className="max-w-4xl p-6 bg-white">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand mx-auto mb-4"></div>
            <p className="text-gray-500">Loading branch data...</p>
          </div>
        </div>
      </div>
    );
  }
  const handleSubmit = async (value: typeof initialValues) => {
    try {
      setLoading(true);
      const data: Record<string, unknown> = {
        name: value?.name,
        location: value?.location,
        
      };
      if(value?.latitude!==0&&value?.longitude==0){
        data.address={
          lat: value?.latitude,
          long: value?.longitude,
        
              }
      }

      const res = await api.patch("/branch/"+id, data);
      toast.success(res.data?.message);
      navigate("/branch");
    } catch (error) {
      toast.error(getApiErrorMessage(error) || "Somethign went wrong!");
    } finally {
      setLoading(false);
    }
  };




  return (
    <div className="max-w-4xl p-6 bg-white">
      <Formik
        initialValues={initialValues}
        validationSchema={CreateBranchSchema}
        onSubmit={handleSubmit}
        enableReinitialize={true}
      >
        {({ values, setFieldValue, errors, touched }) => (
          <Form>
            {/* Header */}
            <header className="relative">
              <div className="absolute h-full top-0 left-0 flex items-center">
                <Button
                  type="button"
                  className="!text-brand-accent !size-[40px] bg-brand hover:bg-brand !rounded-full !p-0 !py-0 flex items-center justify-center !cursor-pointer"
                  onClick={() => navigate(-1)}
                >
                  <IoArrowBack className="text-brand-accent text-lg" />
                </Button>
              </div>
              <div className="flex gap-5 items-center justify-center mb-6">
                <div className="flex gap-4 items-center">
                  <BsBuildingFillAdd className="text-3xl text-brand" />
                  <h1 className="text-3xl font-medium text-gray-700">
                    {isEditMode ? "Edit Branch" : "Create New Branch"}
                  </h1>
                </div>
              </div>
            </header>

            {/* Success/Error Message */}
            {message && (
              <div
                className={`mb-6 px-4 py-3 rounded-lg text-sm font-medium ${
                  status === "success"
                    ? "bg-green-50 text-green-700 border border-green-200"
                    : "bg-red-50 text-red-700 border border-red-200"
                }`}
              >
                {message}
              </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
              {/* Branch Info */}
              <div className="bg-gray-50 p-6 rounded-lg space-y-4">
                <h2 className="text-lg font-medium mb-4">Branch Information</h2>
                <div>
                  <Label className="mb-1">Branch Name *</Label>
                  <Field
                    as={Input}
                    name="name"
                    placeholder="Enter branch name"
                    className={`py-7 ${
                      errors.name && touched.name ? "border-red-500" : ""
                    }`}
                  />
                  {errors.name && touched.name && (
                    <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                  )}
                </div>
                <div>
                  <Label className="mb-1">City/Location *</Label>
                  <Field
                    as={Input}
                    name="location"
                    placeholder="e.g., Addis Ababa, Dire Dawa"
                    className={`py-7 ${
                      errors.location && touched.location
                        ? "border-red-500"
                        : ""
                    }`}
                  />
                  {errors.location && touched.location && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.location}
                    </p>
                  )}
                </div>
                <div>
                  <Label className="mb-1">Phone Number</Label>
                  <Field
                    as={Input}
                    type="tel"
                    name="phone"
                    placeholder="+251 911 234 567"
                    className={`py-7 ${
                      errors.phone && touched.phone ? "border-red-500" : ""
                    }`}
                  />
                  {errors.phone && touched.phone && (
                    <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
                  )}
                </div>
                <div>
                  <Label className="mb-1">Email Address</Label>
                  <Field
                    as={Input}
                    type="email"
                    name="email"
                    placeholder="branch@company.com"
                    className={`py-7 ${
                      errors.email && touched.email ? "border-red-500" : ""
                    }`}
                  />
                  {errors.email && touched.email && (
                    <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                  )}
                </div>
              </div>

              {/* Address & Map */}
              <div className="bg-gray-50 p-6 rounded-lg space-y-4">
                <h2 className="text-lg font-medium mb-4">Physical Address</h2>
                <div>
                  <Label className="mb-1">Branch Address</Label>
                  <MapAddressSelector
                    onAddressSelect={(addressData) => {
                      setFieldValue("address", addressData.address);
                      setFieldValue("latitude", addressData.latitude);
                      setFieldValue("longitude", addressData.longitude);
                    }}
                    initialAddress={values.address}
                    initialLat={values.latitude}
                    initialLng={values.longitude}
                    height="300px"
                  />
                </div>
              </div>
            </div>

            {/* Additional Information */}
            <div className="bg-gray-50 p-6 rounded-lg space-y-4">
              <h2 className="text-lg font-medium mb-4">Additional Details</h2>
              <div>
                <Label className="mb-1">Branch Description</Label>
                <Field
                  as={Textarea}
                  name="description"
                  placeholder="Brief description about this branch, services offered, etc."
                  className="py-4 min-h-[100px]"
                />
              </div>
            </div>

            {/* Action buttons */}
            <div className="bg-gray-50 p-6 rounded-lg mt-6 space-y-4">
              <h2 className="text-lg font-medium mb-4">
                {isEditMode
                  ? "Update Branch Information"
                  : "Complete Branch Setup"}
              </h2>

              <div className="flex gap-4">
                <Button
                  type="button"
                  onClick={() => navigate(-1)}
                  className="flex-1 bg-gray-100 hover:bg-gray-200 cursor-pointer !text-black border border-gray-300"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={status === "submitting"}
                  className={`flex-1 cursor-pointer hover:bg-brand-hover ${
                    status === "submitting"
                      ? "disabled:opacity-70 disabled:cursor-not-allowed"
                      : ""
                  }`}
                >
                  {status === "submitting" ? (
                    <span className="flex items-center gap-2">
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                      <span>
                        {isEditMode
                          ? "Updating Branch..."
                          : "Creating Branch..."}
                      </span>
                    </span>
                  ) : isEditMode ? (
                    "Update Branch"
                  ) : (
                    "Create Branch"
                  )}
                </Button>
              </div>
            </div>
          </Form>
        )}
      </Formik>


     
    </div>
  );
};

export default EditBranchPage;


