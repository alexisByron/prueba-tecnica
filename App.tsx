/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react-native/no-inline-styles */
import { useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { FlatList, Text, TextInput, TouchableHighlight, View } from 'react-native';


const dataOriginal = [
    {
        id: 'V001',
        origen: 'SCL',
        destino: 'LIM',
        precio: 180,
        asientos: 12,
    },
    {
        id: 'V002',
        origen: 'SCL',
        destino: 'MIA',
        precio: 420,
        asientos: 3,
    },
    {
        id: 'V003',
        origen: 'LIM',
        destino: 'BOG',
        precio: 150,
        asientos: 25,
    },
    {
        id: 'V004',
        origen: 'SCL',
        destino: 'EZE',
        precio: 210,
        asientos: 0,
    },
    {
        id: 'V005',
        origen: 'MIA',
        destino: 'SCL',
        precio: 390,
        asientos: 8,
    },
    {
        id: 'V006',
        origen: 'EZE',
        destino: 'SCL',
        precio: 195,
        asientos: 15,
    },
];

const PruebaScreen = () => {
    const [data, setData] = useState<any[]>([]);
    const [showDisponibles, setShowDisponibles] = useState(true);
    const [ordenadoPorPrecioAsc, setOrdenadoPorPrecioAsc] = useState(false);
    const [ordenadoPorPrecioDesc, setOrdenadoPorPrecioDesc] = useState(false);
    // const [searchFlight, setSearchFlight] = useState('');

    const { control, watch } = useForm({
        defaultValues: {
            searchFlight: '',
        },
    });

    const searchFlight = watch('searchFlight');

    useEffect(() => {
        let filteredData: any = dataOriginal;

        if (showDisponibles) {
            console.log('Filtrado por disponibles');
            filteredData = filterByDisponibles(dataOriginal);
        }

        // TODO: Corregir y dejar en una funcion
        if (ordenadoPorPrecioAsc) {
            console.log('Ordenado por precio Asc');
            filteredData = handleOrdenarPorPrecio(filteredData, 'asc');
        }

        if (ordenadoPorPrecioDesc) {
            console.log('Ordenado por precio Desc');
            filteredData = handleOrdenarPorPrecio(filteredData, 'desc');
        }

        setData(filteredData);

        console.log('PruebaScreen mounted');
    }, [showDisponibles, ordenadoPorPrecioAsc, ordenadoPorPrecioDesc]);

 const handleSearch = (query: string) => {
        console.log('Buscando vuelos con query:', query);
        const filteredData = data.filter((item: any) => {
            const origenMatch = item.origen
                .toLowerCase()
                .includes(query.toLowerCase());
            const destinoMatch = item.destino
                .toLowerCase()
                .includes(query.toLowerCase());
            return origenMatch || destinoMatch;
        });
        setData(filteredData);
    };

    useEffect(() => {
        if (searchFlight.length > 0) {
            handleSearch(searchFlight);
            return;
        }
        setData(dataOriginal);
        setShowDisponibles(true);
        setOrdenadoPorPrecioAsc(false);
        setOrdenadoPorPrecioDesc(false);
    }, [searchFlight]);

    const filterByDisponibles = (data: any) => {
        return data.filter((item: any) => item.asientos > 0);
    };

    const handleToggleFilterDisponible = () => {
        setShowDisponibles(prevState => !prevState);
    };

    const handleToggleOrdenarPorPrecio = (direction: 'asc' | 'desc') => {
        if (direction === 'asc') {
            setOrdenadoPorPrecioAsc(prevState => !prevState);
        } else {
            setOrdenadoPorPrecioDesc(prevState => !prevState);
        }
    };

    const handleOrdenarPorPrecio = (data: any, direction: 'asc' | 'desc') => {
        const sortedData = [...data].sort((a: any, b: any) => {
            if (direction === 'asc') {
                return a.precio - b.precio;
            } else {
                return b.precio - a.precio;
            }
        });
        return sortedData;
    };

   

    return (
        <View
            style={{
                flex: 1,
                justifyContent: 'center',
                alignItems: 'center',
                marginTop: 150,
                gap: 12,
            }}>
            <Controller
                render={({ field: { onChange, value } }) => (
                    <TextInput
                        placeholder="Buscar vuelos..."
                        value={value}
                        onChangeText={onChange}
                        style={{
                            borderWidth: 1,
                            borderColor: 'gray',
                            padding: 10,
                            width: 200,
                        }}
                    />
                )}
                control={control}
                name="searchFlight"
            />

            <Text>Numero de vuelos: {data.length}</Text>
            <View style={{ gap: 10 }}>
                <TouchableHighlight
                    onPress={handleToggleFilterDisponible}
                    style={{
                        marginBottom: 20,
                        backgroundColor: 'green',
                        padding: 10,
                        borderRadius: 5,
                    }}>
                    <Text style={{ color: 'white' }}>
                        Cambiar filtro:{' '}
                        {showDisponibles ? 'Disponibles' : 'Todos'}{' '}
                    </Text>
                </TouchableHighlight>
                <TouchableHighlight
                    onPress={() => handleToggleOrdenarPorPrecio('asc')}
                    style={{
                        marginBottom: 20,
                        backgroundColor: 'green',
                        padding: 10,
                        borderRadius: 5,
                    }}>
                    <Text style={{ color: 'white' }}>
                        Ordenar por precio Acendente
                    </Text>
                </TouchableHighlight>
                <TouchableHighlight
                    onPress={() => handleToggleOrdenarPorPrecio('desc')}
                    style={{
                        marginBottom: 20,
                        backgroundColor: 'green',
                        padding: 10,
                        borderRadius: 5,
                    }}>
                    <Text style={{ color: 'white' }}>
                        Ordenar por precio Decendente
                    </Text>
                </TouchableHighlight>
            </View>
            <FlatList
                data={data}
                renderItem={RenderItem}
                numColumns={2}
                contentContainerStyle={{ gap: 8 }}
            />
        </View>
    );
};

const RenderItem = ({ item }: any) => (
    <View
        style={[
            {
                marginBottom: 20,
                borderWidth: 1,
                padding: 10,
                borderColor: 'gray',
                borderRadius: 5,
                marginHorizontal: 10,
                width: 150,
            },
            item.asientos === 0 && { backgroundColor: 'red' },
        ]}>
        <Text
            style={[
                {
                    fontWeight: 'bold',
                    padding: 10,
                    borderWidth: 1,
                    marginBottom: 12,
                },
                item.asientos === 0 && { color: 'white', borderColor: 'white' },
            ]}>{`ID: ${item.id}`}</Text>
        <Text
            style={[
                {
                    fontWeight: 'bold',
                },
                item.asientos === 0 && { color: 'white' },
            ]}>{`origen: ${item.origen}`}</Text>
        <Text
            style={[
                {
                    fontWeight: 'bold',
                },
                item.asientos === 0 && { color: 'white' },
            ]}>{`destino: ${item.destino}`}</Text>
        <Text
            style={[
                {
                    fontWeight: 'bold',
                },
                item.asientos === 0 && { color: 'white' },
            ]}>{`precio: ${item.precio}`}</Text>
        <Text
            style={[
                {
                    fontWeight: 'bold',
                },
                item.asientos === 0 && { color: 'white' },
            ]}>{`asientos: ${item.asientos}`}</Text>
    </View>
);

export default PruebaScreen;
