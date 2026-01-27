import React, { useState } from 'react';
import style from './CreateChatModal.style';
import { Modal } from '@mui/material';
import DropDown from '@/components/Dropdown/Dropdown';
// import { Modal } from '@/components/Modal/Modal';
import debounce from 'lodash.debounce';
import { getUsers } from '@/services/userService';
import { useAppContext } from './context/AppContext';
import { createNewChannel } from '@/services/chatService';
import { useModalContext } from './context/ModalContext';

const noop = () => { };

const CreateChatModal = () => {
    // const peopleList = [
    //     'Jack',
    //     'Marie',
    //     'Paul',
    //     'John',
    //     'Kayla Pennington',
    //     'Tate Tapia',
    //     'Giada Vaughan',
    //     'Roselyn Delgado',
    //     'Haleigh Whitaker',
    //     'Harper Hebert',
    //     'Sam Harmon',
    //     'Lucas Burnett',
    //     'Karlie Oneal',
    //     'Angelique Chase',
    //     'Odin Berger',
    //     'Cassandra Long',
    // ];
    //TODO: handle modal open and close -> tweak ModalContext? handleOpen should be present in ModalContext
    const { user } = useAppContext();
    const { closeModal, modalConfig } = useModalContext();
    const [groupName, setGroupName] = useState('');
    const [people, setPeople] = useState([]);
    const [filteredMap, setFilteredMap] = useState(new Map());
    const filteredList = Array.from(filteredMap.values());
    const [nameEntered, setNameEntered] = useState('');
    const [debouncedName, setDebouncedName] = useState(nameEntered); // Debounced input
    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedName(nameEntered);
        }, 500); // Adjust delay as needed

        return () => clearTimeout(handler);
    }, [nameEntered]);

    // 2. Fetch users from API after debounce
    useEffect(() => {
        const fetchUsers = async () => {
            if (!debouncedName.trim()) {
                setFilteredMap(new Map());
                setNoPeopleFound(false);
                return;
            }

            try {
                const { data, error } = await getUsers(debouncedName);
                if (data && data.peopleList) {
                    // Remove any duplicates that already exist in "people"
                    setFilteredMap((prevMap) => {
                        const updatedMap = new Map(prevMap); // clone previous map

                        for (const person of data.peopleList) {
                            if (!updatedMap.has(person._id)) {
                                updatedMap.set(person._id, person);
                            }
                        }

                        return updatedMap;
                    });
                } else {
                    setFilteredMap(new Map());
                    // Optionally handle error here
                }
            } catch (err) {
                console.error('Error fetching users:', err);
                setFilteredMap(new Map());
            }
        };
        fetchUsers();
    }, [debouncedName, people]);
    const handleChange = (event) => {
        const { value } = event.target;
        setNameEntered(value);
        // const matchingPeople = peopleList.filter((data) => {
        //     return data.toLowerCase().includes(value.toLowerCase());
        // });
        // if (matchingPeople.length === 0) {
        //     // setNoPeopleFound(true);
        // } else setFilteredList(matchingPeople);
    };

    const addPeople = () => {
        //TODO: call event 'join-room' from chatService
        const { data, error } = createNewChannel(people, groupName);
        if (data) {
            const channelObj = {
                // {_id: id, channelName: ActualName} -> structure
                _id: data.newChannel._id,
                channelName: data.newChannel.channelName
            }
            user.channels.append(channelObj);
        } else {
            //set error toaster that failed to add channel and try again
        }
        // send channel members and channelName, userId
    }

    const onClickedOption = (option) => {
        if (!people.includes(option)) {
            setPeople([...people, option]);
            const userInput = document.getElementById('userInput');
            const namesDisplayed = document.getElementById('displayNames');
            const tag = document.createElement('div');
            tag.classList.add('tag', 'nunito-sans');
            tag.id = `tag-${people.length}`;
            tag.textContent = option;

            const removeName = document.createElement('div');
            // removeName.className = 'cross-btn';
            removeName.id = `cross-${people.length}`;
            const span = document.createElement('button');
            span.classList.add('material-icons', 'cross-btn');
            span.textContent = 'close';
            removeName.append(span);
            span.onclick = function () {
                const newArray = people.filter((name) => name != option);
                setPeople(newArray);
                tag.remove();
            };

            tag.appendChild(removeName);
            namesDisplayed.insertBefore(tag, userInput);
        }
    };
    //TODO: added input to write name 
    return (
        <Modal
            open={modalConfig.display}
            onClose={closeModal}
        >
            <div className="search-container">
                <div className="heading">
                    <div className="title nunito-sans">Add people to #channel</div>
                </div>
                <div>
                    <input
                        className='input'
                        onChange={() => setGroupName(e.value.target)}
                        value={groupName}
                    />
                </div>
                <div id="displayNames" className="display-names">
                    <div id="userInput" className="input-box">
                        <input
                            className="input"
                            onChange={handleChange}
                            value={nameEntered}
                        />
                    </div>
                </div>
                <DropDown
                    id="dropdown"
                    dropdownOptions={filteredList}
                    selectedValuesInInput={people}
                    inputValue={nameEntered}
                    onInputChange={handleChange}
                    onDropDownOptionClicked={onClickedOption}
                />
            </div>
            <button onClick={addPeople}>Add People</button>
            <style jsx>{style}</style>
        </Modal>
    );
};

export default CreateChatModal;
