import Modal from "../ui/Modal";
import InquiryForm from "./InquiryForm";

export default function InquiryModal({ open, onClose, property, intent = "contact" }) {
  const viewing = intent === "viewing";

  return (
    <Modal open={open} onClose={onClose} labelledBy="inquiry-title">
      <p className="label-xs">{viewing ? "Schedule a viewing" : "Contact agent"}</p>
      <h2 id="inquiry-title" className="mt-2 font-display text-2xl font-semibold text-navy">
        {property ? property.name : "Talk to an advisor"}
      </h2>
      <p className="mt-1.5 text-sm text-body">
        {property
          ? `${property.city}, ${property.region} · ${property.type}`
          : "Tell us what you are looking for and we will call you back."}
      </p>
      <div className="mt-6">
        <InquiryForm property={property} intent={intent} onDone={onClose} resetKey={open} />
      </div>
    </Modal>
  );
}
