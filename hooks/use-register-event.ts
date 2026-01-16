import { AppEvent, EventType } from '@/domain/types';
import { saveEventLocal } from '@/storage/database';
import { useState } from 'react';
import { Alert } from 'react-native';
import { v4 as uuidv4 } from 'uuid';


const useRegisterEvent = () => {
    const [type, setType] = useState<EventType>('PAYMENT');
    const [amount, setAmount] = useState<string>('');
    const [note, setNote] = useState<string>('');

    const handleSave = async () => {
        if (!note) return Alert.alert("Error", "La nota es obligatoria");

        const newEvent: AppEvent = {
            id: uuidv4(),
            type,
            amount: parseFloat(amount) || 0,
            note: note.trim(),
            createdAt: new Date().toISOString(),
            status: 'PENDING'
        };

        try {
            saveEventLocal(newEvent);
            Alert.alert("Éxito", "Evento guardado localmente");
            setAmount('');
            setNote('');
        } catch (e) {
            Alert.alert("Error", "No se pudo guardar");
        }
    };

    return {
        type,
        setType,
        amount,
        setAmount,
        note,
        setNote,
        handleSave,
    }
}

export default useRegisterEvent

