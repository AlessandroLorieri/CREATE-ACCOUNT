import { useState } from "react";
import {
    Container,
    Row,
    Col,
    Card,
    Form,
    Button,
    Modal,
} from "react-bootstrap";
import "./SignupForm.css";

const SignupForm = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
    });

    const [error, setError] = useState("");
    const [showSuccess, setShowSuccess] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (
            !formData.name.trim() ||
            !formData.email.trim() ||
            !formData.password ||
            !formData.confirmPassword
        ) {
            setError("Compila tutti i campi.");
            return;
        }

        if (formData.password !== formData.confirmPassword) {
            setError("Le password non coincidono.");
            return;
        }

        setError("");
        setShowSuccess(true);
    };

    return (
        <Container className="vh-100 d-flex align-items-center">
            <Row className="justify-content-center w-100 ">
                <Col xs={12} md={8} lg={6}>
                    <Card className="signupCard shadow-sm">
                        <Card.Body>
                            <h2 className="mb-4 text-center">CREATE ACCOUNT</h2>

                            <Form onSubmit={handleSubmit}>
                                <Form.Group className="mb-3" controlId="formName">
                                    <Form.Label>Nome</Form.Label>
                                    <Form.Control
                                        type="text"
                                        placeholder="Inserisci il tuo nome"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                    />
                                </Form.Group>

                                <Form.Group className="mb-3" controlId="formEmail">
                                    <Form.Label>Email</Form.Label>
                                    <Form.Control
                                        type="email"
                                        placeholder="nome@esempio.com"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                    />
                                </Form.Group>

                                <Form.Group className="mb-3" controlId="formPassword">
                                    <Form.Label>Password</Form.Label>
                                    <Form.Control
                                        type="password"
                                        placeholder="Inserisci una password"
                                        name="password"
                                        value={formData.password}
                                        onChange={handleChange}
                                    />
                                </Form.Group>

                                <Form.Group className="mb-3" controlId="formConfirmPassword">
                                    <Form.Label>Ripeti password</Form.Label>
                                    <Form.Control
                                        type="password"
                                        placeholder="Ripeti la password"
                                        name="confirmPassword"
                                        value={formData.confirmPassword}
                                        onChange={handleChange}
                                    />
                                </Form.Group>

                                {error && (
                                    <p className="text-danger small mb-2">
                                        {error}
                                    </p>
                                )}

                                <div className="d-grid">
                                    <Button type="submit" variant="primary">
                                        Registrati
                                    </Button>
                                </div>
                            </Form>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            <Modal
                show={showSuccess}
                onHide={() => setShowSuccess(false)}
                centered
            >
                <Modal.Header closeButton>
                    <Modal.Title>Registrazione completata</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    Il tuo account è stato creato con successo.
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="primary" onClick={() => setShowSuccess(false)}>
                        Ok
                    </Button>
                </Modal.Footer>
            </Modal>
        </Container>
    );
};

export default SignupForm;
