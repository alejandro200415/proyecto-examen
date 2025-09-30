import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  FlatList,
  Alert,
} from "react-native";

export default function App() {
  const [tarea, setTarea] = useState("");
  const [tareas, setTareas] = useState([]);
  const [editandoId, setEditandoId] = useState(null);
  const [seleccionadas, setSeleccionadas] = useState([]);

  // Agregar tarea
  const agregarTarea = () => {
    if (tarea.trim() === "") return;

    if (editandoId !== null) {
      Alert.alert(
        "Confirmar edición",
        "¿Seguro que deseas guardar los cambios?",
        [
          { text: "Cancelar", style: "cancel" },
          {
            text: "Sí, guardar",
            onPress: () => {
              setTareas(
                tareas.map((t) =>
                  t.id === editandoId ? { ...t, texto: tarea } : t
                )
              );
              setEditandoId(null);
              setTarea("");
            },
          },
        ]
      );
    } else {
      setTareas([
        ...tareas,
        { id: Date.now().toString(), texto: tarea },
      ]);
      setTarea("");
    }
  };

  // Eliminar tarea con confirmación
  const eliminarTarea = (id) => {
    Alert.alert(
      "Confirmar eliminación",
      "¿Seguro que deseas eliminar esta tarea?",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Eliminar",
          style: "destructive",
          onPress: () => {
            setTareas(tareas.filter((t) => t.id !== id));
            setSeleccionadas(seleccionadas.filter((sel) => sel !== id));
          },
        },
      ]
    );
  };

  // Editar tarea (llenar input)
  const editarTarea = (id, texto) => {
    setTarea(texto);
    setEditandoId(id);
  };

  // Marcar/deseleccionar tarea
  const toggleSeleccion = (id) => {
    if (seleccionadas.includes(id)) {
      setSeleccionadas(seleccionadas.filter((sel) => sel !== id));
    } else {
      setSeleccionadas([...seleccionadas, id]);
    }
  };

  // Eliminar varias seleccionadas
  const eliminarSeleccionadas = () => {
    Alert.alert(
      "Confirmar eliminación",
      `¿Seguro que deseas eliminar ${seleccionadas.length} tarea(s)?`,
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Eliminar",
          style: "destructive",
          onPress: () => {
            setTareas(tareas.filter((t) => !seleccionadas.includes(t.id)));
            setSeleccionadas([]);
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Mis Tareas</Text>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Escribe una nueva tarea..."
          placeholderTextColor="#aaa"
          value={tarea}
          onChangeText={setTarea}
        />
        <TouchableOpacity style={styles.botonAgregar} onPress={agregarTarea}>
          <Text style={styles.textoBoton}>
            {editandoId ? "Actualizar" : "Agregar"}
          </Text>
        </TouchableOpacity>
      </View>

      {seleccionadas.length > 0 && (
        <TouchableOpacity
          style={styles.botonEliminarSeleccion}
          onPress={eliminarSeleccionadas}
        >
          <Text style={styles.textoBoton}>
            Eliminar {seleccionadas.length} seleccionadas
          </Text>
        </TouchableOpacity>
      )}

      <FlatList
        data={tareas}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => {
          const seleccionado = seleccionadas.includes(item.id);
          return (
            <View style={[styles.tarea, seleccionado && styles.tareaSeleccionada]}>
              {/* Marcador */}
              <TouchableOpacity
                style={[
                  styles.checkbox,
                  seleccionado && styles.checkboxMarcado,
                ]}
                onPress={() => toggleSeleccion(item.id)}
              >
                {seleccionado && <Text style={styles.check}>✔</Text>}
              </TouchableOpacity>

              {/* Texto */}
              <Text
                style={[
                  styles.textoTarea,
                  seleccionado && styles.textoSeleccionado,
                ]}
              >
                {item.texto}
              </Text>

              {/* Botones */}
              <View style={styles.botones}>
                <TouchableOpacity
                  style={styles.botonEditar}
                  onPress={() => editarTarea(item.id, item.texto)}
                >
                  <Text style={styles.textoBoton}>Editar</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.botonEliminar}
                  onPress={() => eliminarTarea(item.id)}
                >
                  <Text style={styles.textoBoton}>Eliminar</Text>
                </TouchableOpacity>
              </View>
            </View>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1E1E2E",
    padding: 20,
  },
  titulo: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginVertical: 20,
    color: "#E0E0E0",
  },
  inputContainer: {
    flexDirection: "row",
    marginBottom: 20,
  },
  input: {
    flex: 1,
    backgroundColor: "#2A2A3D",
    borderRadius: 10,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: "#444",
    color: "#fff",
  },
  botonAgregar: {
    marginLeft: 10,
    backgroundColor: "#4F46E5",
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 10,
  },
  textoBoton: {
    color: "#fff",
    fontWeight: "bold",
  },
  botonEliminarSeleccion: {
    backgroundColor: "#DC2626",
    padding: 12,
    borderRadius: 10,
    marginBottom: 15,
    alignItems: "center",
  },
  tarea: {
    backgroundColor: "#2A2A3D",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#333",
  },
  tareaSeleccionada: {
    backgroundColor: "#374151",
    borderColor: "#6366F1",
  },
  textoTarea: {
    fontSize: 16,
    color: "#E5E5E5",
    flex: 1,
    marginLeft: 10,
  },
  textoSeleccionado: {
    color: "#A5B4FC",
    textDecorationLine: "line-through",
  },
  botones: {
    flexDirection: "row",
  },
  botonEditar: {
    backgroundColor: "#2563EB",
    padding: 8,
    borderRadius: 8,
    marginRight: 5,
  },
  botonEliminar: {
    backgroundColor: "#DC2626",
    padding: 8,
    borderRadius: 8,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderWidth: 2,
    borderColor: "#888",
    borderRadius: 5,
    justifyContent: "center",
    alignItems: "center",
  },
  checkboxMarcado: {
    backgroundColor: "#4F46E5",
    borderColor: "#6366F1",
  },
  check: {
    color: "#fff",
    fontWeight: "bold",
  },
});
