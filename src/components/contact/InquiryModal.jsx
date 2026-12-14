import Modal from "../ui/Modal";
import InquiryForm from "./InquiryForm";

export default function InquiryModal({ open, onClose, property, intent = "contact" }) {
  const viewing = intent === "viewing";

  return (
    <Modal open={open} onClose={onClose} labelledBy="inquiry-title">
      <p className="label-xs">{viewing ? "زمان‌بندی بازدید" : "تماس با مشاور"}</p>
      <h2 id="inquiry-title" className="mt-2 font-display text-2xl font-semibold text-navy">
        {property ? property.name : "با یک مشاور صحبت کنید"}
      </h2>
      <p className="mt-1.5 text-sm text-body">
        {property
          ? `${property.city}، ${property.region} · ${property.type}`
          : "بگویید به دنبال چه هستید تا با شما تماس بگیریم."}
      </p>
      <div className="mt-6">
        <InquiryForm property={property} intent={intent} onDone={onClose} resetKey={open} />
      </div>
    </Modal>
  );
}
