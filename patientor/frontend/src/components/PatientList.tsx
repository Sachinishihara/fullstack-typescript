import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Button
} from '@mui/material';
import type { NonSensitivePatient, NewPatient } from '../types';
import patientService from '../services/patients';
import AddPatientModal from './AddPatientModal';
import { getError } from '../utils';

interface Props {
  patients: NonSensitivePatient[];
  onAdd: (patient: NonSensitivePatient) => void;
}

const PatientList = ({ patients, onAdd }: Props) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [error, setError] = useState('');

  const closeModal = () => {
    setModalOpen(false);
    setError('');
  };

  const submitNewPatient = async (values: NewPatient) => {
    try {
      const patient = await patientService.create(values);
      onAdd(patient);
      closeModal();
    } catch (error: unknown) {
      setError(getError(error));
    }
  };

  return (
    <div>
      <h2>Patient list</h2>

      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Name</TableCell>
            <TableCell>Gender</TableCell>
            <TableCell>Occupation</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {patients.map(patient => (
            <TableRow key={patient.id}>
              <TableCell>
                <Link to={`/patients/${patient.id}`}>
                  {patient.name}
                </Link>
              </TableCell>
              <TableCell>{patient.gender}</TableCell>
              <TableCell>{patient.occupation}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <AddPatientModal
        modalOpen={modalOpen}
        onClose={closeModal}
        onSubmit={values => {
          void submitNewPatient(values);
        }}
        error={error}
      />

      <Button onClick={() => setModalOpen(true)}>
        Add new patient
      </Button>
    </div>
  );
};

export default PatientList;
