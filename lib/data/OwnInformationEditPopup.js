import React, { useState, useEffect } from 'react';
import Button from '@material-ui/core/Button';
import {useRouter} from "next/router";

export default function OwnInformationeditPopUp() {
  const router = useRouter();

  const handleClickOpen = (e) => {
    e.preventDefault();
    router.push("/us/user/profile/update/personal-info/");
  };


  return (
    <div >
      <Button size='small' color="secondary" onClick={handleClickOpen}>
        Edit
      </Button>
    </div>
  );
}
