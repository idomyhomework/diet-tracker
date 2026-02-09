import { useState } from 'react';
import { useAppDispatch } from '../store/hooks';
import { createProfile, updateProfile } from '../store/appSlice';
import { UserData, Gender, ActivityLevel, Goal } from '../types';

interface ProfileFormProps {
  onCancel?: () => void;
  existingData?: UserData;
  profileId?: string;
}

export default function ProfileForm({ onCancel, existingData, profileId }: ProfileFormProps) {
  const dispatch = useAppDispatch();
  const [formData, setFormData] = useState<UserData>(existingData || {
    name: '',
    weight: 70,
    height: 170,
    age: 25,
    gender: 'male',
    activityLevel: 3,
    goal: 'maintain',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (profileId) {
      dispatch(updateProfile({ id: profileId, userData: formData }));
    } else {
      dispatch(createProfile(formData));
    }
  };

  return (
    <div className="min-h-screen bg-dark-bg flex items-center justify-center p-8">
      <div className="max-w-2xl w-full bg-dark-card rounded-2xl p-8 border border-dark-border">
        <h2 className="text-4xl font-display font-bold text-white mb-8">
          {profileId ? 'Editar Perfil' : 'Crear Nuevo Perfil'}
        </h2>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">
              Nombre
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full bg-dark-bg border border-dark-border rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent-primary transition-colors"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">
                Peso (kg)
              </label>
              <input
                type="number"
                value={formData.weight}
                onChange={(e) => setFormData({ ...formData, weight: parseFloat(e.target.value) })}
                className="w-full bg-dark-bg border border-dark-border rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent-primary transition-colors"
                required
                min="30"
                max="300"
                step="0.1"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">
                Altura (cm)
              </label>
              <input
                type="number"
                value={formData.height}
                onChange={(e) => setFormData({ ...formData, height: parseFloat(e.target.value) })}
                className="w-full bg-dark-bg border border-dark-border rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent-primary transition-colors"
                required
                min="100"
                max="250"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">
                Edad
              </label>
              <input
                type="number"
                value={formData.age}
                onChange={(e) => setFormData({ ...formData, age: parseInt(e.target.value) })}
                className="w-full bg-dark-bg border border-dark-border rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent-primary transition-colors"
                required
                min="15"
                max="100"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">
                Sexo
              </label>
              <select
                value={formData.gender}
                onChange={(e) => setFormData({ ...formData, gender: e.target.value as Gender })}
                className="w-full bg-dark-bg border border-dark-border rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent-primary transition-colors"
              >
                <option value="male">Hombre</option>
                <option value="female">Mujer</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">
              Actividad Semanal (días)
            </label>
            <input
              type="range"
              min="1"
              max="7"
              value={formData.activityLevel}
              onChange={(e) => setFormData({ ...formData, activityLevel: parseInt(e.target.value) as ActivityLevel })}
              className="w-full accent-accent-primary"
            />
            <div className="flex justify-between text-sm text-gray-500 mt-1">
              <span>Sedentario (1)</span>
              <span className="text-accent-primary font-bold">{formData.activityLevel} días</span>
              <span>Muy Activo (7)</span>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">
              Objetivo
            </label>
            <div className="grid grid-cols-3 gap-3">
              {[
                { value: 'lose', label: 'Perder Peso' },
                { value: 'maintain', label: 'Mantener' },
                { value: 'gain', label: 'Ganar Peso' },
              ].map((goal) => (
                <button
                  key={goal.value}
                  type="button"
                  onClick={() => setFormData({ ...formData, goal: goal.value as Goal })}
                  className={`px-4 py-3 rounded-lg font-medium transition-all ${
                    formData.goal === goal.value
                      ? 'bg-accent-primary text-dark-bg'
                      : 'bg-dark-bg text-gray-400 hover:text-white border border-dark-border hover:border-gray-600'
                  }`}
                >
                  {goal.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-4 pt-4">
            <button
              type="submit"
              className="flex-1 bg-accent-primary hover:bg-accent-primary/90 text-dark-bg font-bold py-4 rounded-lg transition-colors"
            >
              {profileId ? 'Guardar Cambios' : 'Crear Perfil'}
            </button>
            {onCancel && (
              <button
                type="button"
                onClick={onCancel}
                className="px-8 bg-dark-bg hover:bg-dark-hover border border-dark-border text-white font-medium py-4 rounded-lg transition-colors"
              >
                Cancelar
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
