import { Form, FormGroup, Label, Input } from "reactstrap";
import axios from "axios";
import { useState } from "react";

export default function NewMemberForm({ addMember }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    if (isSubmitting) return;

    const form = event.currentTarget;
    const { fullName, email, notes } = Object.fromEntries(new FormData(form));
    const person = { fullName, email, notes };

    setIsSubmitting(true);
    setErrorMessage("");
    try {
      await axios.post("https://jsonplaceholder.typicode.com/posts", person);
      addMember(person);
      form.reset();
    } catch (error) {
      console.error("Takım arkadaşı eklenemedi:", error);
      setErrorMessage("Takım arkadaşı eklenemedi. Lütfen tekrar dene.");
    } finally {
      setIsSubmitting(false);
    }
  }
  return (
    <Form onSubmit={handleSubmit}>
      <FormGroup>
        <Label for="fullName">Ad soyad</Label>
        <Input id="fullName" name="fullName" type="text" required />
      </FormGroup>

      <FormGroup>
        <Label for="email">email</Label>
        <Input id="email" name="email" type="email" required />
      </FormGroup>

      <FormGroup>
        <Label for="notes">Notlar</Label>
        <Input id="notes" name="notes" type="textarea" />
      </FormGroup>
      {errorMessage && (
        <p className="text=danger" role="alert">
          {errorMessage}
        </p>
      )}
      <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
        {isSubmitting ? "Ekleniyor..." : "Kaydet"}
      </button>
    </Form>
  );
}
